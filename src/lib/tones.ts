import type { Tone } from "../types";

/** Static class strings so Tailwind can detect them. Foregrounds are chosen for contrast on each fill. */
export const toneClasses: Record<Tone, { bg: string; deep: string; border: string; solid: string }> = {
  lavender: { bg: "bg-lavender", deep: "text-brand-deep", border: "border-brand/25", solid: "bg-brand" },
  sky: { bg: "bg-sky", deep: "text-sky-deep", border: "border-sky-deep/25", solid: "bg-sky-deep" },
  mint: { bg: "bg-mint", deep: "text-mint-deep", border: "border-mint-deep/25", solid: "bg-mint-deep" },
  peach: { bg: "bg-peach", deep: "text-peach-deep", border: "border-peach-deep/25", solid: "bg-peach-deep" },
  pink: { bg: "bg-pink", deep: "text-pink-deep", border: "border-pink-deep/25", solid: "bg-pink-deep" },
};
