const LINKS = [
  ["#work", "01 Work"],
  ["#about", "02 About"],
  ["#skills", "03 Skills"],
  ["#contact", "04 Contact"],
];

export default function Nav() {
  return (
    <header className="flex flex-col gap-4 border-b-2 border-ink py-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:py-7">
      <a href="#top" className="flex items-baseline gap-2.5 no-underline">
        <span className="font-display text-[28px] tracking-[1px]">SUTHESH.</span>
        <span className="font-jp text-sm font-black text-acc" lang="ja">ステッシュ</span>
      </a>
      <nav aria-label="Primary" className="flex justify-between gap-4 font-mono text-xs sm:flex-wrap sm:justify-start sm:gap-7 sm:text-sm">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="no-underline">{label}</a>
        ))}
      </nav>
    </header>
  );
}
