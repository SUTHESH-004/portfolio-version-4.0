import SectionTitle from "./SectionTitle";

const TREE = [
  { tag: "MAIN CLASS", title: "BACKEND", items: "Java · Spring Boot · REST APIs · JWT · SQL · DSA" },
  { tag: "DAY JOB", title: "APPIAN", items: "Process models · Expression rules · Interfaces · Integrations · Web APIs" },
  { tag: "SUB CLASS", title: "FRONTEND", items: "React · Vite · GSAP · JavaScript · Node.js" },
  { tag: "UNLOCKING", title: "NEXT ARC", items: "Docker · AWS · Spring AI · AppSec / DevSecOps" },
];

export default function Skills() {
  return (
    <section id="skills" className="flex flex-col gap-10 pb-28">
      <SectionTitle jp="技術">Skill tree</SectionTitle>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] border-2 border-ink">
        {TREE.map((s) => (
          <div key={s.title} className="flex flex-col gap-3 border-r border-line p-7 last:border-r-0">
            <p className="m-0 font-mono text-xs tracking-[2px] text-acc">{s.tag}</p>
            <h3 className="m-0 font-display text-[30px] font-normal">{s.title}</h3>
            <p className="m-0 leading-[1.8] text-soft">{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
