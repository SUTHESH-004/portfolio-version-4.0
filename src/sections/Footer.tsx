import { SITE } from "../data/site";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 px-[clamp(20px,5vw,64px)] py-7 font-mono text-xs text-mute">
      <span>© {new Date().getFullYear()} {SITE.name} · Coimbatore</span>
      <span lang="ja">終わり — to be continued</span>
    </footer>
  );
}
