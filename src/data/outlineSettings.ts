/** Tuning for the hero's tech-word outline. Adjust live with the ⚙ gear (dev server only). */
export type OutlineSettings = {
  size: number;
  sizeMix: number;
  gap: number;
  figureHeight: number;
  figureMaxWidth: number;
  figureMaxWidthNarrow: number;
  font: keyof typeof OUTLINE_FONTS;
  bothSides: boolean;
};

export const OUTLINE_FONTS = {
  mono: '"JetBrains Mono", ui-monospace, monospace',
  inter: "Inter, system-ui, sans-serif",
  anton: "Anton, Impact, sans-serif",
};

export const DEFAULT_OUTLINE: OutlineSettings = {
  size: 25,
  sizeMix: 0.85,
  gap: 0,
  figureHeight: 1,
  figureMaxWidth: 0.59,
  figureMaxWidthNarrow: 0.85,
  font: "mono",
  bothSides: true,
};
