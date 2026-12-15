export const chapels = [
  {
    slug: "candlelit-abbey",
    atmosphere: "#25150d", glow: "#7c421b", metal: "#e3bf82", motif: "candlelight",
    name: "Candlelit Abbey",
    access: "free",
    accent: "#d9b574",
    description:
      "Candlelight gathers in amber glass. A quiet beginning to your restoration.",
  },
  {
    slug: "moonlit-cathedral",
    atmosphere: "#0c142d", glow: "#324e8c", metal: "#cbdcf7", motif: "moonlight",
    name: "Moonlit Cathedral",
    access: "free",
    accent: "#a7c5ef",
    description: "Silver light and sapphire shadows beneath a tranquil moon.",
  },
  {
    slug: "overgrown-chapel",
    atmosphere: "#0c211b", glow: "#315b34", metal: "#c1d5a3", motif: "botanical",
    name: "Overgrown Chapel",
    access: "free",
    accent: "#a9c48a",
    description:
      "Forest greens soften old stone, and the chapel begins to breathe again.",
  },
  {
    slug: "blooming-cloister",
    atmosphere: "#2b1028", glow: "#864564", metal: "#f2c1d5", motif: "floral",
    name: "Blooming Cloister",
    access: "free",
    accent: "#e8abc6",
    description:
      "Petals, lilac light and the delicate color of a garden in bloom.",
  },
  {
    slug: "crimson-vespers",
    atmosphere: "#290b19", glow: "#872b40", metal: "#efb4a1", motif: "ruby",
    name: "Crimson Vespers",
    access: "premium",
    accent: "#ef9a9e",
    description:
      "Ruby light illuminates a world of deep crimson and dramatic shadow.",
  },
  {
    slug: "obsidian-organum",
    atmosphere: "#100e25", glow: "#3f447c", metal: "#a2dfe6", motif: "metallic",
    name: "Obsidian Organum",
    access: "premium",
    accent: "#78ddd5",
    description: "Luminous teal shines through intricate dark ornament.",
  },
  {
    slug: "emerald-abyss",
    atmosphere: "#062723", glow: "#176d58", metal: "#a3e4c1", motif: "emerald",
    name: "Emerald Abyss",
    access: "premium",
    accent: "#8ad7ae",
    description:
      "Emerald depths and rich botanical detail invite a closer look.",
  },
  {
    slug: "astral-basilica",
    atmosphere: "#241335", glow: "#7e5c9d", metal: "#e2d1f5", motif: "celestial",
    name: "Astral Basilica",
    access: "premium",
    accent: "#d4c2f5",
    description:
      "Pearl, opal and celestial light meet in an otherworldly sanctuary.",
  },
  {
    slug: "cathedral-of-cascades",
    atmosphere: "#0c2331", glow: "#306177", metal: "#b1e3ee", motif: "cascades",
    name: "Cathedral of Cascades",
    access: "premium",
    accent: "#8ccde8",
    description:
      "Flowing blues and luminous silver evoke a chapel shaped by water.",
  },
] as const;

/** Website UI colors sampled/interpreted from the approved chapel environments; artwork is never recolored. */
export const chapelStyle = (c: (typeof chapels)[number]) => `--chapel-bg:${c.atmosphere};--chapel-glow:${c.glow};--metal:${c.metal};--accent:${c.accent}`;
