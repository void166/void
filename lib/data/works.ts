// Portfolio works — titles/categories/descriptions are editable copy.
// `media` is the real project footage (video or animated image) shown in the
// showcase; `visual` still drives the procedural art used as the loading
// state and the reduced-motion list fallback.
export type Work = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  /** live site — when set, the title and a "Live site" button link out */
  live?: string;
  /** public source code */
  repo?: string;
  media?: {
    type: "video" | "image";
    src: string;
  };
  visual: {
    pattern: 0 | 1 | 2 | 3 | 4;
    seed: number;
    colA: string; // primary glow
    colB: string; // secondary
    colC: string; // deep base
  };
};

export const works: Work[] = [
  {
    slug: "void-afterdark",
    title: "VOID / Afterdark",
    category: "E-commerce / 3D / Web",
    year: "2026",
    description:
      "A streetwear drop you walk into — a 3D showroom built in Three.js where every display is a product, with a full shop and QPay checkout behind it.",
    live: "https://ecome-ebon.vercel.app",
    repo: "https://github.com/void166/ecome",
    media: { type: "image", src: "/works/afterdark.png" },
    visual: { pattern: 4, seed: 15.2, colA: "#d4ff3a", colB: "#5c7a00", colC: "#070a02" },
  },
  {
    slug: "dental-blu",
    title: "Dental Blu",
    category: "Healthcare / Web",
    year: "2026",
    description:
      "A clinic experience built on calm — clean typography, soft motion, and a booking flow that feels effortless.",
    media: { type: "video", src: "/works/dentalblu.mp4" },
    visual: { pattern: 0, seed: 11.3, colA: "#59e3ff", colB: "#1b4fff", colC: "#030b18" },
  },
  {
    slug: "uppsala-taxi",
    title: "Uppsala Taxi",
    category: "Booking System / Full-Stack",
    year: "2026",
    description:
      "Taxi booking platform — route and date picker, passenger options, instant booking and an admin panel, on a Node/TypeScript backend.",
    live: "https://taxi-book-seven.vercel.app",
    repo: "https://github.com/void166/taxiBook",
    media: { type: "image", src: "/works/taxi.png" },
    visual: { pattern: 0, seed: 19.4, colA: "#ffd23a", colB: "#c48a00", colC: "#140d00" },
  },
  {
    slug: "vela-private-travel",
    title: "Vela Private Travel",
    category: "Luxury Travel / Web",
    year: "2026",
    description:
      "A cinematic scroll story for a private travel brand — a frame-by-frame flight over the Indonesian archipelago that sells the trip before the first click.",
    live: "https://scroll-nine-lac.vercel.app",
    repo: "https://github.com/void166/scroll",
    media: { type: "video", src: "/works/vela.mp4" },
    visual: { pattern: 1, seed: 6.1, colA: "#ffb35e", colB: "#3a6bff", colC: "#060a14" },
  },
  {
    slug: "sparkform-creative",
    title: "Sparkform Creative",
    category: "Brand / Web",
    year: "2025",
    description:
      "A creative-agency identity in motion — bold forms, kinetic type, and a palette that sparks.",
    media: { type: "video", src: "/works/sparkform-creative.mp4" },
    visual: { pattern: 2, seed: 8.9, colA: "#7dffb0", colB: "#00c26e", colC: "#02120a" },
  },
  {
    slug: "blue-agency",
    title: "BLUE Creative Agency",
    category: "Agency / Landing Page",
    year: "2026",
    description:
      "A loud, kinetic landing page for an Ulaanbaatar creative studio — oversized type, motion and a bold single-color identity. React + Vite.",
    live: "https://blue-agency-phi.vercel.app",
    repo: "https://github.com/void166/blue-agency",
    media: { type: "video", src: "/works/blue.mp4" },
    visual: { pattern: 2, seed: 3.3, colA: "#5c8bff", colB: "#1a45ff", colC: "#02061a" },
  },
];

// Not shown right now (no public link yet) — move back into `works` to feature them.
export const moreWorks: Work[] = [
  {
    slug: "innovation-studio",
    title: "Innovation Studio",
    category: "Web Experience",
    year: "2026",
    description:
      "A studio site concept where every scroll beat lands with cinematic pacing and layered depth.",
    media: { type: "video", src: "/works/innovation-studio.mp4" },
    visual: { pattern: 1, seed: 4.7, colA: "#ff4fd8", colB: "#7b2bff", colC: "#12031c" },
  },
  {
    slug: "ev-showcase",
    title: "EV Showcase",
    category: "Product Film / Web",
    year: "2025",
    description:
      "A white-on-white electric vehicle presentation — studio lighting and product motion built for the web.",
    media: { type: "video", src: "/works/ev-showcase.mp4" },
    visual: { pattern: 3, seed: 27.1, colA: "#ffb35e", colB: "#ff5e3a", colC: "#170803" },
  },
];
