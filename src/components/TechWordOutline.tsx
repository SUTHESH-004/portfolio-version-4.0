import { useEffect, useRef, useState, type ReactNode } from "react";
import { ACCENT_WORDS, TECH_WORDS } from "../data/techWords";

/*
 * Typographic portrait: tech words pack tightly against the edge of a
 * transparent cut-out image. When the image fades out, the words leave the
 * person's outline behind as negative space.
 */

const DEFAULT_FONT = '"JetBrains Mono", ui-monospace, monospace';
const DUR = 1.25;
const SCALES = [0.85, 0.9, 1, 1, 1, 1, 1, 1.15, 1.3, 1.6];

type Item = { t: string; f: string; c: string; x: number; y: number; sx: number; d: number };
type Prox = (px: number, py: number) => number;

const rnd = <T,>(a: readonly T[]): T => a[(Math.random() * a.length) | 0];

type Props = {
  src: string;
  alt: string;
  words?: string[];
  accentWords?: string[];
  /** Space between the words and the outline, in px. */
  gap?: number;
  /** Base text size, in px. */
  size?: number;
  /** Fill words on the right of the figure as well as the left. */
  bothSides?: boolean;
  /** Fade the image out once the words have settled. */
  autoHide?: boolean;
  /** Show the Hide/Replay buttons. */
  controls?: boolean;
  /** Replay the fly-in each time the stage scrolls back into view. */
  replayOnScroll?: boolean;
  /** Figure height as a fraction of the stage height. */
  figureHeight?: number;
  /** Largest figure width as a fraction of the stage width on wide screens. */
  figureMaxWidth?: number;
  /** Same, for screens under 700px wide. */
  figureMaxWidthNarrow?: number;
  /** 0 = every row the same size, 1 = full mix of small and large rows. */
  sizeMix?: number;
  /** Tailwind classes positioning the Hide/Replay buttons. */
  controlsClassName?: string;
  /** CSS font-family for the words. */
  fontFamily?: string;
  /** Word colour as "r,g,b". */
  inkRgb?: string;
  /** Accent word colour as "r,g,b". */
  accentRgb?: string;
  /** Classes for the stage; must give it a position and a size (default: "relative"). */
  className?: string;
  children?: ReactNode;
};

export default function TechWordOutline({
  src,
  alt,
  words = TECH_WORDS,
  accentWords = ACCENT_WORDS,
  gap = 10,
  size = 13,
  bothSides = true,
  autoHide = true,
  controls = true,
  replayOnScroll = true,
  figureHeight = 0.95,
  figureMaxWidth = 0.5,
  figureMaxWidthNarrow = 0.62,
  sizeMix = 1,
  controlsClassName = "bottom-5 right-5",
  fontFamily = DEFAULT_FONT,
  inkRgb = "244,241,234",
  accentRgb = "255,77,58",
  className = "relative",
  children,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const replayRef = useRef<() => void>(() => {});
  const cancelAutoRef = useRef<() => void>(() => {});
  const [visible, setVisible] = useState(true);
  // animate the first time only; later prop changes (e.g. live tuning) redraw in place
  const playedRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current, cv = canvasRef.current, img = imgRef.current;
    if (!stage || !cv || !img) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const accent = new Set(accentWords);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mcache = new Map<string, number>();
    const font = (w: number, s: number) => `${w} ${s}px ${fontFamily}`;
    let W = 0, H = 0, items: Item[] = [], raf = 0, t0 = 0, auto = 0, rt = 0, alive = true;

    const measure = (t: string, f: string) => {
      const k = f + "|" + t;
      let m = mcache.get(k);
      if (m === undefined) { ctx.font = f; m = ctx.measureText(t).width; mcache.set(k, m); }
      return m;
    };

    function fill(a: number, b: number, side: "L" | "R", y: number, s: number, prox: Prox) {
      const width = b - a;
      if (width < s * 1.6) return;
      const sp = s * 0.42, row: { t: string; f: string; w: number; acc: boolean }[] = [];
      let used = 0, miss = 0;
      while (miss < 40) {
        const t = rnd(words), acc = accent.has(t) && Math.random() < 0.55;
        const wt = acc ? 700 : rnd([400, 400, 500, 500, 600]), f = font(wt, s), m = measure(t, f);
        const need = (row.length ? sp : 0) + m;
        if (used + need <= width) { row.push({ t, f, w: m, acc }); used += need; miss = 0; }
        else { miss++; if (width - used < s * 1.4) break; }
      }
      if (!row.length) return;
      const n = row.length;
      // justify so the row ends exactly on the silhouette edge
      let x = a;
      const gapAdd = n > 1 ? (width - used) / (n - 1) : 0;
      if (n === 1 && side === "L") x = b - row[0].w;
      for (const r of row) {
        const p = prox(x + r.w / 2, y - s * 0.35), al = 0.16 + 0.84 * Math.pow(p, 1.1);
        const c = r.acc ? `rgba(${accentRgb},${Math.max(0.45, al).toFixed(3)})` : `rgba(${inkRgb},${al.toFixed(3)})`;
        const fromR = side === "R";
        items.push({
          t: r.t, f: r.f, c, x, y,
          sx: fromR ? x + 220 + Math.random() * 420 : x - 220 - Math.random() * 420,
          d: Math.random() * 0.7 + (fromR ? 1 - x / W : x / W) * 0.9,
        });
        x += r.w + sp + gapAdd;
      }
    }

    function layout() {
      const r = stage!.getBoundingClientRect();
      W = Math.floor(r.width); H = Math.floor(r.height);
      if (!W || !H || !img!.naturalWidth) return false;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv!.width = W * dpr; cv!.height = H * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.textBaseline = "alphabetic";

      // place the figure: centred, bottom-aligned, tall
      const ar = img!.naturalWidth / img!.naturalHeight;
      let h = H * figureHeight, w = h * ar;
      const maxW = W * (W < 700 ? figureMaxWidthNarrow : figureMaxWidth);
      if (w > maxW) { w = maxW; h = w / ar; }
      const x = Math.round((W - w) / 2), y = Math.round(H - h);
      Object.assign(img!.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });

      // alpha mask
      const oc = document.createElement("canvas");
      oc.width = W; oc.height = H;
      const o = oc.getContext("2d", { willReadFrequently: true })!;
      o.drawImage(img!, x, y, w, h);
      let d: Uint8ClampedArray;
      try { d = o.getImageData(0, 0, W, H).data; } catch { return false; }

      const first = new Float32Array(H).fill(Infinity), last = new Float32Array(H).fill(-Infinity);
      const C = 6, gw = Math.ceil(W / C), gh = Math.ceil(H / C), dist = new Float32Array(gw * gh).fill(1e9);
      let bR = -Infinity;
      const x0 = Math.max(0, x | 0), x1 = Math.min(W, Math.ceil(x + w)), y0 = Math.max(0, y | 0);
      for (let j = y0; j < H; j++) {
        for (let i = x0; i < x1; i++) {
          if (d[(j * W + i) * 4 + 3] > 60) {
            if (i < first[j]) first[j] = i;
            if (i > last[j]) last[j] = i;
            dist[((j / C) | 0) * gw + ((i / C) | 0)] = 0;
          }
        }
        if (last[j] > bR) bR = last[j];
      }
      if (bR < 0) bR = x1;

      // coarse distance field so words glow near the outline
      for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
        const k = j * gw + i; let v = dist[k];
        if (i) v = Math.min(v, dist[k - 1] + 1);
        if (j) { v = Math.min(v, dist[k - gw] + 1); if (i) v = Math.min(v, dist[k - gw - 1] + 1.41); if (i < gw - 1) v = Math.min(v, dist[k - gw + 1] + 1.41); }
        dist[k] = v;
      }
      for (let j = gh - 1; j >= 0; j--) for (let i = gw - 1; i >= 0; i--) {
        const k = j * gw + i; let v = dist[k];
        if (i < gw - 1) v = Math.min(v, dist[k + 1] + 1);
        if (j < gh - 1) { v = Math.min(v, dist[k + gw] + 1); if (i < gw - 1) v = Math.min(v, dist[k + gw + 1] + 1.41); if (i) v = Math.min(v, dist[k + gw - 1] + 1.41); }
        dist[k] = v;
      }
      const fall = Math.min(W, H) * 0.16;
      const prox: Prox = (px, py) => {
        const i = Math.min(gw - 1, Math.max(0, (px / C) | 0)), j = Math.min(gh - 1, Math.max(0, (py / C) | 0));
        return Math.exp((-dist[j * gw + i] * C) / fall);
      };

      // set rows of type
      items = [];
      mcache.clear();
      const pad = Math.max(10, W * 0.02);
      // large type on wide stages, scaled down so narrow screens still get several words a row
      const base0 = Math.max(10, Math.min(size, W / 16));
      const minScale = 1 + (SCALES[0] - 1) * sizeMix;
      let yy = 6;
      while (yy < H - 2) {
        const edges = (s: number) => {
          const r1 = yy + Math.ceil(s * 1.12);
          let fx = Infinity, lx = -Infinity, fMax = -Infinity, lMin = Infinity;
          for (let j = Math.max(0, Math.floor(yy - gap)); j < Math.min(H, Math.ceil(r1 + gap)); j++) {
            if (first[j] < fx) fx = first[j];
            if (last[j] > lx) lx = last[j];
            if (first[j] !== Infinity) { if (first[j] > fMax) fMax = first[j]; if (last[j] < lMin) lMin = last[j]; }
          }
          // how far the outline slopes within this row: big slopes leave wedges of empty space
          const slope = fx === Infinity ? 0 : Math.max(fMax - fx, lx - lMin);
          return { r1, fx, lx, slope };
        };
        let s = Math.max(7, Math.round(base0 * (1 + (rnd(SCALES) - 1) * sizeMix)));
        let e = edges(s);
        // hug the outline: where it slopes steeply, use the smallest size so rows step down more finely
        if (e.slope > s * 0.8) {
          const sm = Math.max(7, Math.round(base0 * minScale));
          if (sm < s) { s = sm; e = edges(s); }
        }
        const { r1, fx, lx } = e;
        const base = r1 - Math.round(s * 0.24);
        if (fx === Infinity) fill(pad, bothSides ? W - pad : bR, "L", base, s, prox);
        else {
          fill(pad, fx - gap, "L", base, s, prox);
          if (bothSides) fill(lx + gap, W - pad, "R", base, s, prox);
        }
        yy = r1;
      }
      return true;
    }

    function draw(t: number | null) {
      ctx!.clearRect(0, 0, W, H);
      let done = true;
      for (const it of items) {
        let k = t === null ? 1 : (t - it.d) / DUR;
        if (k < 1) done = false;
        if (k <= 0) continue;
        if (k > 1) k = 1;
        const e = 1 - Math.pow(1 - k, 4);
        ctx!.font = it.f; ctx!.fillStyle = it.c; ctx!.globalAlpha = Math.min(1, k * 2.4);
        ctx!.fillText(it.t, it.sx + (it.x - it.sx) * e, it.y);
      }
      ctx!.globalAlpha = 1;
      return done;
    }

    function loop(now: number) {
      if (!t0) t0 = now;
      if (!draw((now - t0) / 1000)) raf = requestAnimationFrame(loop);
    }

    function play(animate: boolean) {
      cancelAnimationFrame(raf); clearTimeout(auto);
      if (!alive || !layout()) return;
      if (!animate || reduce) { draw(null); return; }
      setVisible(true);
      t0 = 0; raf = requestAnimationFrame(loop);
      if (autoHide) {
        const end = Math.max(0, ...items.map((i) => i.d)) + DUR;
        auto = window.setTimeout(() => setVisible(false), (end + 0.8) * 1000);
      }
    }

    replayRef.current = () => play(true);
    cancelAutoRef.current = () => clearTimeout(auto);


    const ro = new ResizeObserver(() => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        const r = stage.getBoundingClientRect();
        if (items.length && (Math.floor(r.width) !== W || Math.floor(r.height) !== H)) play(false);
      }, 160);
    });
    ro.observe(stage);

    // replay the fly-in when the stage comes back into view after being scrolled away
    let leftView = false;
    const io = replayOnScroll
      ? new IntersectionObserver(
          ([entry]) => {
            const inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
            if (!inView) {
              if (playedRef.current) leftView = true;
            } else if (leftView) {
              leftView = false;
              play(true);
            }
          },
          { threshold: [0, 0.15] },
        )
      : null;
    io?.observe(stage);

    // wait for every weight of the web font so measured widths match what's drawn
    const fontsReady = document.fonts?.load
      ? Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(font(w, 13)))).catch(() => {})
      : Promise.resolve();
    const start = () => {
      fontsReady.then(() => {
        if (!alive || !img.complete || !img.naturalWidth) return;
        play(!playedRef.current);
        playedRef.current = true;
      });
    };
    img.addEventListener("load", start);
    start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf); clearTimeout(auto); clearTimeout(rt);
      img.removeEventListener("load", start);
      ro.disconnect();
      io?.disconnect();
    };
  }, [src, words, accentWords, gap, size, bothSides, autoHide, fontFamily, inkRgb, accentRgb, figureHeight, figureMaxWidth, figureMaxWidthNarrow, sizeMix, replayOnScroll]);

  const toggle = () => { cancelAutoRef.current(); setVisible((v) => !v); };

  return (
    <div ref={stageRef} className={`overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`pointer-events-none absolute drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-900 ease-out motion-reduce:transition-none ${visible ? "opacity-100" : "translate-y-2 opacity-0"}`}
      />
      {children}
      {controls && (
        <div className={`absolute z-10 flex gap-2 ${controlsClassName}`}>
          <button type="button" onClick={toggle} className="tw-btn tw-btn-pri">
            {visible ? "Hide image" : "Show image"}
          </button>
          <button type="button" onClick={() => replayRef.current()} className="tw-btn">
            Replay
          </button>
        </div>
      )}
    </div>
  );
}
