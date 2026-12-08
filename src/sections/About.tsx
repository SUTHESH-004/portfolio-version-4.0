import SectionTitle from "./SectionTitle";

const TIMELINE = [
  ["Associate Technical Consultant · WNS-VURAM", "2025 —"],
  ["B.E. Electronics & Communication · Sri Shakthi IET", "2025"],
];

export default function About() {
  return (
    <section id="about" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-14 py-28">
      <SectionTitle jp="自己紹介">
        Who
        <br />I am
      </SectionTitle>
      <div className="flex flex-col gap-5 text-lg leading-[1.7] text-softer">
        <p className="m-0">
          I'm an Associate Technical Consultant at <strong className="text-ink">WNS-VURAM</strong>, building Appian
          workflows, integrations and web APIs for enterprise clients from a fully remote team.
        </p>
        <p className="m-0">
          Outside work I go deep on the backend — Java, Spring Boot and data structures — and ship real products for
          real businesses around Tamil Nadu.
        </p>
        <div className="flex flex-col border-t border-line text-[15px]">
          {TIMELINE.map(([role, year]) => (
            <div key={role} className="flex justify-between gap-4 border-b border-line py-4">
              <span>{role}</span>
              <span className="font-mono text-mute">{year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
