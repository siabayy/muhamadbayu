import type { PropertyColor } from "@/data/portfolio";

export const PROPERTY_COLOR_STYLES: Record<
  PropertyColor,
  { bg: string; text: string; label: string }
> = {
  brown: { bg: "#8B4513", text: "#FFFDF7", label: "BROWN DEED" },
  lightblue: { bg: "#7AD0F5", text: "#141A17", label: "LIGHT BLUE" },
  pink: { bg: "#D93B8A", text: "#FFFDF7", label: "MAGENTA DEED" },
  orange: { bg: "#F37C22", text: "#141A17", label: "ORANGE DEED" },
  red: { bg: "#D92B2B", text: "#FFFDF7", label: "RED DEED" },
  yellow: { bg: "#F6C324", text: "#141A17", label: "YELLOW DEED" },
  green: { bg: "#1D8A4E", text: "#FFFDF7", label: "GREEN DEED" },
  darkblue: { bg: "#15489C", text: "#FFFDF7", label: "DARK BLUE" },
  railroad: { bg: "#141A17", text: "#FFFDF7", label: "RAILROAD" },
  utility: { bg: "#475569", text: "#FFFDF7", label: "UTILITY" },
};
