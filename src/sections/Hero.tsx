import { useState } from "react";
import TechWordOutline from "../components/TechWordOutline";
import OutlineTuner from "../components/OutlineTuner";
import { DEFAULT_OUTLINE, OUTLINE_FONTS } from "../data/outlineSettings";
import heroImg from "../assets/image.png";
import { SITE } from "../data/site";
import { ArrowIcon, GitHubIcon } from "../components/icons";


export default function Hero() {
  const [outline, setOutline] = useState(DEFAULT_OUTLINE);

  return (
    <section id="top" className="flex flex-col gap-10 pt-6 pb-16 sm:gap-14 sm:pt-10 sm:pb-20">
      {/* Manga panel: the tech-word outline is the centrepiece */}
      {/* Phones: full-bleed, height sized to the near-square photo plus a band of words above it.
          sm and up: tall framed panel. */}
      <div className="relative -mx-5 h-[min(125vw,88svh)] min-h-[420px] overflow-hidden border-y-[3px] border-ink bg-panel sm:mx-0 sm:h-[clamp(600px,90vh,960px)] sm:border-x-[3px]">
        <div className="speed absolute inset-0" aria-hidden="true" />
        <div className="tone absolute inset-0" aria-hidden="true" />
        <TechWordOutline
          src={heroImg}
          alt={`Portrait of ${SITE.name}`}
          className="absolute inset-0"
          controlsClassName="top-3 left-3 sm:top-4 sm:left-4"
          size={outline.size}
          sizeMix={outline.sizeMix}
          gap={outline.gap}
          figureHeight={outline.figureHeight}
          figureMaxWidth={outline.figureMaxWidth}
          figureMaxWidthNarrow={outline.figureMaxWidthNarrow}
          fontFamily={OUTLINE_FONTS[outline.font]}
          bothSides={outline.bothSides}
          autoHide={false}
        />
        <div
          lang="ja"
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 bg-panel/80 px-1 py-1.5 font-jp text-[clamp(20px,4vw,44px)] sm:top-5 sm:right-5 sm:py-2 leading-none font-black text-acc [writing-mode:vertical-rl]"
        >
          開発者
        </div>
        <div className="absolute bottom-0 left-0 bg-ink px-3 py-2 font-display text-base tracking-[1px] text-bg sm:px-5 sm:py-3.5 sm:text-[22px]">
          {SITE.name.toUpperCase()}
        </div>
      </div>
      {import.meta.env.DEV && <OutlineTuner value={outline} onChange={setOutline} />}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-end gap-10">
        <div className="flex flex-col gap-7">
          <p className="m-0 font-mono text-sm tracking-[2px] text-acc">EP.01 — SOFTWARE DEVELOPER · COIMBATORE, IN</p>
          <h1 className="m-0 font-display text-[clamp(48px,8vw,120px)] leading-[.92] font-normal tracking-[-1px] uppercase">
            I build systems
            <br />
            that <span className="text-acc">cut out</span>
            <br />
            the middleman.
          </h1>
        </div>
        <div className="flex flex-col gap-7">
          <p className="m-0 max-w-[520px] text-lg leading-relaxed text-soft">
            Backend-first developer working in Java, Spring Boot and Appian. I turn messy small-business operations —
            billing, stock, attendance, approvals — into software that just runs.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#work"
              className="inline-flex min-h-13 items-center gap-2.5 bg-acc px-6.5 font-bold text-bg no-underline [clip-path:polygon(0_0,100%_0,94%_100%,0_100%)] hover:text-bg"
            >
              See the work <ArrowIcon />
            </a>
            <a
              href={SITE.github}
              className="inline-flex min-h-13 items-center gap-2.5 border-2 border-ink px-6 font-semibold no-underline"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
