import type { AccentKey } from "@/data/site";

export interface AccentStyle {
  text: string;
  bg: string;
  soft: string;
  border: string;
  dot: string;
  gradient: string;
  hex: string;
}

export const accents: Record<AccentKey, AccentStyle> = {
  green: {
    text: "text-brand-deep-green",
    bg: "bg-brand-green",
    soft: "bg-brand-green/12",
    border: "border-brand-green/40",
    dot: "bg-brand-green",
    gradient: "from-brand-green/25 via-brand-green/5 to-transparent",
    hex: "#06FE24",
  },
  "deep-green": {
    text: "text-brand-deep-green",
    bg: "bg-brand-deep-green",
    soft: "bg-brand-deep-green/10",
    border: "border-brand-deep-green/30",
    dot: "bg-brand-deep-green",
    gradient: "from-brand-deep-green/20 via-brand-deep-green/5 to-transparent",
    hex: "#0A8F1C",
  },
  violet: {
    text: "text-accent-violet",
    bg: "bg-accent-violet",
    soft: "bg-accent-violet/10",
    border: "border-accent-violet/25",
    dot: "bg-accent-violet",
    gradient: "from-accent-violet/18 via-accent-violet/5 to-transparent",
    hex: "#7C3AED",
  },
  cyan: {
    text: "text-[#0b7f9e]",
    bg: "bg-accent-cyan",
    soft: "bg-accent-cyan/12",
    border: "border-accent-cyan/30",
    dot: "bg-accent-cyan",
    gradient: "from-accent-cyan/20 via-accent-cyan/5 to-transparent",
    hex: "#00D4FF",
  },
  orange: {
    text: "text-[#a35c00]",
    bg: "bg-accent-orange",
    soft: "bg-accent-orange/12",
    border: "border-accent-orange/30",
    dot: "bg-accent-orange",
    gradient: "from-accent-orange/20 via-accent-orange/5 to-transparent",
    hex: "#FF9F1C",
  },
  pink: {
    text: "text-[#b0135f]",
    bg: "bg-accent-pink",
    soft: "bg-accent-pink/10",
    border: "border-accent-pink/25",
    dot: "bg-accent-pink",
    gradient: "from-accent-pink/18 via-accent-pink/5 to-transparent",
    hex: "#FF3D9A",
  },
};

export function accentOf(key: AccentKey | undefined): AccentStyle {
  return accents[key ?? "green"];
}
