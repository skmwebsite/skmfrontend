const SPICE_LEVEL_LABELS: Record<number, string> = {
  1: "No Spice",
  2: "Less",
  3: "Medium",
  4: "Hot",
};

export const getSpiceLevelLabel = (level: number) =>
  SPICE_LEVEL_LABELS[level] || "Medium";
