import { SITE } from "../data/site";

const btn = "inline-flex min-h-13 items-center px-6 font-bold no-underline";

export default function Contact() {
  return (
    <section id="contact" className="speed bg-acc text-bg">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-[clamp(20px,5vw,64px)] py-24">
        <p className="m-0 font-mono text-sm tracking-[2px]">NEXT EPISODE —</p>
        <h2 className="m-0 font-display text-[clamp(56px,9vw,140px)] leading-[.9] font-normal uppercase">
          Let's build
          <br />
          something real.
        </h2>
        <div className="flex flex-wrap gap-3.5">
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className={`${btn} bg-bg text-ink hover:text-acc`}>{SITE.email}</a>
          )}
          <a href={SITE.github} className={`${btn} border-2 border-bg hover:text-ink`}>{SITE.githubLabel}</a>
          {SITE.linkedin && (
            <a href={SITE.linkedin} className={`${btn} border-2 border-bg hover:text-ink`}>LinkedIn</a>
          )}
        </div>
      </div>
    </section>
  );
}
