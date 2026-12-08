import type { ReactNode } from "react";

export default function SectionTitle({ children, jp }: { children: ReactNode; jp: string }) {
  return (
    <h2 className="m-0 font-display text-[clamp(48px,6vw,88px)] leading-[.95] font-normal uppercase">
      {children}{" "}
      <span lang="ja" className="font-jp text-[.4em] text-acc">{jp}</span>
    </h2>
  );
}
