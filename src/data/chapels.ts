import registry from './chapel-registry.json';
// Local editorial/environment details; identity and availability come from the shared catalog.
const chapelEditorial = [
  {
    slug: "candlelit-abbey",
    atmosphere: "#25150d", glow: "#7c421b", metal: "#e3bf82", motif: "candlelight",
    description:
      "Candlelight gathers in amber glass. A quiet beginning to your restoration.",
  },
  {
    slug: "moonlit-cathedral",
    atmosphere: "#0c142d", glow: "#324e8c", metal: "#cbdcf7", motif: "moonlight",
    description: "Silver light and sapphire shadows beneath a tranquil moon.",
  },
  {
    slug: "overgrown-chapel",
    atmosphere: "#0c211b", glow: "#315b34", metal: "#c1d5a3", motif: "botanical",
    description:
      "Forest greens soften old stone, and the chapel begins to breathe again.",
  },
  {
    slug: "blooming-cloister",
    atmosphere: "#2b1028", glow: "#864564", metal: "#f2c1d5", motif: "floral",
    description:
      "Petals, lilac light and the delicate color of a garden in bloom.",
  },
  {
    slug: "crimson-vespers",
    atmosphere: "#290b19", glow: "#872b40", metal: "#efb4a1", motif: "ruby",
    description:
      "Ruby light illuminates a world of deep crimson and dramatic shadow.",
  },
  {
    slug: "obsidian-organum",
    atmosphere: "#100e25", glow: "#3f447c", metal: "#a2dfe6", motif: "metallic",
    description: "Luminous teal shines through intricate dark ornament.",
  },
  {
    slug: "emerald-abyss",
    atmosphere: "#062723", glow: "#176d58", metal: "#a3e4c1", motif: "emerald",
    description:
      "Emerald depths and rich botanical detail invite a closer look.",
  },
  {
    slug: "astral-basilica",
    atmosphere: "#241335", glow: "#7e5c9d", metal: "#e2d1f5", motif: "celestial",
    description:
      "Pearl, opal and celestial light meet in an otherworldly sanctuary.",
  },
  {
    slug: "cathedral-of-cascades",
    atmosphere: "#0c2331", glow: "#306177", metal: "#b1e3ee", motif: "cascades",
    description:
      "Flowing blues and luminous silver evoke a chapel shaped by water.",
  },
] as const;
export const chapels=chapelEditorial.map(c=>{const shared=registry.chapels[c.slug];return {...c,name:shared.displayName,access:shared.availability.completeFree?'free':'premium',accent:shared.palette.accent};});

/** Website UI colors sampled/interpreted from the approved chapel environments; artwork is never recolored. */
export const chapelStyle = (c: (typeof chapels)[number]) => `--chapel-bg:${c.atmosphere};--chapel-glow:${c.glow};--metal:${c.metal};--accent:${c.accent}`;
