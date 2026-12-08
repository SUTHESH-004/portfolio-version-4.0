const STATS = [
  { big: "1 LIVE", small: "client site in production" },
  { big: "JAVA", small: "+ Spring Boot backend focus" },
  { big: "APPIAN", small: "workflows at WNS-VURAM" },
  { big: "2025", small: "B.E. ECE · started building pro", accent: true },
];

export default function Stats() {
  return (
    <section aria-label="Quick facts" className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] border-y-2 border-ink">
      {STATS.map((s) => (
        <div key={s.big} className="border-r border-line p-6 last:border-r-0">
          <div className={`font-display text-[40px] ${s.accent ? "text-acc" : ""}`}>{s.big}</div>
          <div className="text-sm text-soft">{s.small}</div>
        </div>
      ))}
    </section>
  );
}
