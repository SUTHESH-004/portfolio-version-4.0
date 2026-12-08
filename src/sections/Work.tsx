import SectionTitle from "./SectionTitle";

type Case = { tag: string; title: string; body: string; stack?: string; link?: { href: string; label: string } };

const CASES: Case[] = [
  {
    tag: "CASE 02 · SAAS",
    title: "RESTOSTACK",
    body: "Restaurant billing, stock deduction and sales analytics. Built first for a real client in Trichy; core logic hand-written in Spring Boot.",
    stack: "Spring Boot · React · JWT · AWS",
  },
  {
    tag: "CASE 03 · LIVE",
    title: "SRIS BEAUTY PARLOUR",
    body: "A launched site for a local salon — services, booking enquiries and a landing page the owner actually uses.",
    link: { href: "https://srisparlour.com", label: "srisparlour.com ↗" },
  },
  {
    tag: "CASE 04 · PLAY",
    title: "CLASHDEV",
    body: "A gamified learning portal — levels, battles and progress that make practising code feel like a game.",
    // TODO: complete the stack
    stack: "React · Node",
  },
];

const Shot = ({ className = "", label }: { className?: string; label: string }) => (
  <div className={`tone flex items-center justify-center font-mono text-xs text-mute ${className}`}>[ {label} ]</div>
);

export default function Work() {
  return (
    <section id="work" className="flex scroll-mt-6 flex-col gap-10 pt-28 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle jp="作品">
          Selected
          <br />
          Work
        </SectionTitle>
        <p className="m-0 max-w-[380px] leading-relaxed text-soft">
          Each project is a case study: the problem, the system I designed, and what shipped.
        </p>
      </div>

      {/* Flagship */}
      <article className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] border-[3px] border-ink">
        <div className="tone relative flex min-h-[380px] items-center justify-center bg-acc font-mono text-[13px] text-bg">
          <span className="absolute top-[18px] left-[18px] bg-bg px-3 py-1.5 text-xs tracking-[2px] text-ink">FLAGSHIP</span>
          [ Dashboard screenshot ]
        </div>
        <div className="flex flex-col gap-[18px] p-10">
          <p className="m-0 font-mono text-[13px] tracking-[2px] text-acc">CASE 01 · IN PROGRESS</p>
          <h3 className="m-0 font-display text-[56px] leading-none font-normal">VANTEXSOFT</h3>
          <p className="m-0 text-[17px] leading-relaxed text-softer">
            An operations platform for small businesses — attendance, stock, production tracking, machine maintenance,
            client records and salary — with Appian-driven approvals and AI agents on top of a Java backend.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 font-mono text-xs">
            {["Java", "Spring Boot", "Appian", "AI agents"].map((t) => (
              <li key={t} className="border border-ink px-2.5 py-1.5">{t}</li>
            ))}
          </ul>
          {/* TODO: link the case study */}
          <a href="#work" className="mt-auto font-bold underline underline-offset-[6px]">Read the case study →</a>
        </div>
      </article>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
        {CASES.map((c) => (
          <article key={c.title} className="flex flex-col border-2 border-ink">
            <Shot label="Screenshot" className="h-[200px] border-b-2 border-ink bg-card" />
            <div className="flex grow flex-col gap-3 p-7">
              <p className="m-0 font-mono text-xs tracking-[2px] text-acc">{c.tag}</p>
              <h3 className="m-0 font-display text-4xl font-normal">{c.title}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-soft">{c.body}</p>
              {c.link ? (
                <a href={c.link.href} className="mt-auto font-mono text-xs">{c.link.label}</a>
              ) : (
                <p className="m-0 mt-auto font-mono text-xs text-softer">{c.stack}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
