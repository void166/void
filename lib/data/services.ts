// Freelance services — edit names, prices and timelines here; the site reads from this file.
// Prices are starting points ("from"), quoted in USD.
export type Service = {
  name: string;
  price: string;
  timeline: string;
  pitch: string;
  includes: string[];
  example?: string; // slug of a project in lib/data/works.ts
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Landing Page",
    price: "from $300",
    timeline: "5–7 days",
    pitch: "One sharp page that explains your offer and turns visitors into leads.",
    includes: ["Custom design, mobile-first", "Contact / lead form", "Basic SEO + analytics", "Hosting setup"],
    example: "blue-agency",
  },
  {
    name: "Business Website",
    price: "from $600",
    timeline: "2–3 weeks",
    pitch: "A multi-page site for your brand — fast, polished and easy to update.",
    includes: ["Up to 6 pages", "Animations that feel premium", "Content you can edit", "SEO + Google Maps"],
    example: "vela-private-travel",
    featured: true,
  },
  {
    name: "Booking & Web Apps",
    price: "from $1,200",
    timeline: "3–6 weeks",
    pitch: "Booking systems, dashboards and online stores with a real backend.",
    includes: ["Bookings, payments or a shop", "Admin panel", "Database + API", "Email / SMS notifications"],
    example: "uppsala-taxi",
  },
  {
    name: "AI Chatbot",
    price: "from $400",
    timeline: "1–2 weeks",
    pitch: "A chatbot trained on your business that answers customers 24/7.",
    includes: ["Trained on your FAQ & docs", "Website widget", "Hands off to you when needed", "Monthly support available"],
  },
];

export const process = [
  { step: "01", title: "Free call", text: "Tell me about your business and goals. I reply within 24 hours." },
  { step: "02", title: "Clear quote", text: "Fixed price, fixed timeline, no surprises." },
  { step: "03", title: "Build & preview", text: "You see progress on a live link and give feedback as we go." },
  { step: "04", title: "Launch", text: "I deploy it, hand it over, and support you after launch." },
];
