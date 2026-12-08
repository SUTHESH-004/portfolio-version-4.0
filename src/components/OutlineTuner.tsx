import { useState } from "react";
import { DEFAULT_OUTLINE, OUTLINE_FONTS, type OutlineSettings } from "../data/outlineSettings";

type Num = { [K in keyof OutlineSettings]: OutlineSettings[K] extends number ? K : never }[keyof OutlineSettings];

const SLIDERS: { key: Num; label: string; min: number; max: number; step: number; unit?: string }[] = [
  { key: "size", label: "Word size", min: 10, max: 60, step: 1, unit: "px" },
  { key: "sizeMix", label: "Size variety", min: 0, max: 1, step: 0.05 },
  { key: "gap", label: "Gap to outline", min: 0, max: 30, step: 1, unit: "px" },
  { key: "figureHeight", label: "Image height", min: 0.5, max: 1, step: 0.01 },
  { key: "figureMaxWidth", label: "Image max width", min: 0.3, max: 0.9, step: 0.01 },
  { key: "figureMaxWidthNarrow", label: "Image width (mobile)", min: 0.4, max: 1, step: 0.01 },
];

/** Floating gear panel for tuning the outline live. Copy the values when you're happy. */
export default function OutlineTuner({
  value,
  onChange,
}: {
  value: OutlineSettings;
  onChange: (v: OutlineSettings) => void;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof OutlineSettings>(k: K, v: OutlineSettings[K]) => onChange({ ...value, [k]: v });

  const copy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(value, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 font-mono text-xs">
      {open && (
        <div
          id="outline-tuner"
          className="w-[300px] max-w-[calc(100vw-40px)] border-2 border-ink bg-bg/95 p-4 shadow-[6px_6px_0_var(--color-acc)] backdrop-blur"
        >
          <p className="mb-3 tracking-[2px] text-acc">OUTLINE SETTINGS</p>
          <div className="flex flex-col gap-3">
            {SLIDERS.map((s) => (
              <label key={s.key} className="flex flex-col gap-1">
                <span className="flex justify-between text-soft">
                  {s.label}
                  <b className="font-semibold text-ink">
                    {value[s.key]}
                    {s.unit ?? ""}
                  </b>
                </span>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={value[s.key]}
                  onChange={(e) => set(s.key, +e.target.value)}
                  className="accent-acc"
                />
              </label>
            ))}
            <label className="flex items-center justify-between gap-2 text-soft">
              Font
              <select
                value={value.font}
                onChange={(e) => set("font", e.target.value as OutlineSettings["font"])}
                className="border border-ink bg-bg px-2 py-1 text-ink"
              >
                {Object.keys(OUTLINE_FONTS).map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-soft">
              <input
                type="checkbox"
                checked={value.bothSides}
                onChange={(e) => set("bothSides", e.target.checked)}
                className="h-4 w-4 accent-acc"
              />
              Words on both sides
            </label>
            <div className="mt-1 flex gap-2">
              <button type="button" onClick={copy} className="tw-btn tw-btn-pri grow justify-center">
                {copied ? "Copied" : "Copy values"}
              </button>
              <button type="button" onClick={() => onChange(DEFAULT_OUTLINE)} className="tw-btn">
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="outline-tuner"
        aria-label="Outline settings"
        className="tw-btn tw-btn-pri h-12 w-12 justify-center px-0 text-xl"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </svg>
      </button>
    </div>
  );
}
