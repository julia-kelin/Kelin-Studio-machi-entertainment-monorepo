/** Organiser-console + admin sample data. Ported from the prototype. */
import { PARTNERS } from "./partners";

export interface Order {
  id: string;
  buyer: string;
  event: string;
  qty: string;
  total: string;
  method: string;
  status: "Completed" | "Refunded" | "Pending";
  date: string;
}

const BUYERS = [
  "Wei Ling Tan", "Arjun Pillai", "Nurul Hidayah", "Chen Jiaxin", "Marcus Lim",
  "Priya Raman", "Siti Aisyah", "Daniel Koh", "Zhang Wei", "Rachel Ng",
  "Farid Rahman", "Ong Kai Xuan", "Emily Wong", "Ravi Shankar", "Lim Mei Ling",
  "Joshua Tay", "Nadia Iskandar", "Huang Liwen", "Kelvin Soh", "Aisha Begum",
];
const METHODS = ["WeChat Pay", "Alipay", "WeChat Pay", "Visa", "Alipay", "Mastercard", "WeChat Pay", "Apple Pay", "Alipay", "Visa"];
const STATUSES: Order["status"][] = ["Completed", "Completed", "Completed", "Completed", "Refunded", "Completed", "Completed", "Pending", "Completed", "Completed"];
const ORDER_EVENTS = ["Neon Circus", "Nightfall Strings", "Monologues in the Round", "Bugis Laughs", "Sentosa Sunset", "Fireflies (S2)"];

export const ORDERS: Order[] = Array.from({ length: 40 }, (_, i) => {
  const qty = (i % 4) + 1;
  const price = [68, 55, 72, 28, 45, 88][i % 6];
  return {
    id: `MC-${4820 - i}-SG`,
    buyer: BUYERS[i % BUYERS.length],
    event: ORDER_EVENTS[i % ORDER_EVENTS.length],
    qty: `${qty} × eTicket`,
    total: `SGD ${(qty * price + 2).toLocaleString("en-SG")}`,
    method: METHODS[i % METHODS.length],
    status: STATUSES[i % STATUSES.length],
    date: `${28 - (i % 27)}/07/2026`,
  };
});

export const CREATOR_EVENTS = [
  { name: "Machi Live: Neon Circus", when: "Sat 1 Aug 2026, 20:00", status: "On sale", sold: "412 / 500", pct: "82%", gross: "SGD 36,256" },
  { name: "Nightfall Strings: Esplanade Sessions", when: "Fri 31 Jul 2026, 19:30", status: "On sale", sold: "268 / 320", pct: "84%", gross: "SGD 14,740" },
  { name: "Contemporary Ballet: Monsoon", when: "Wed 19 Aug 2026, 20:00", status: "On sale", sold: "96 / 400", pct: "24%", gross: "SGD 6,240" },
  { name: "Neon Circus — Second Season", when: "Draft · no date set", status: "Draft", sold: "0 / 500", pct: "0%", gross: "SGD 0" },
  { name: "Chamber Series: Rain Studies", when: "Sun 14 Jun 2026, 16:00", status: "Past", sold: "284 / 300", pct: "95%", gross: "SGD 11,076" },
];

export const PAYOUTS = [
  { date: "31/07/2026", events: "Neon Circus · Nightfall Strings", gross: "SGD 30,460", net: "SGD 28,940", status: "Scheduled" },
  { date: "24/07/2026", events: "Nightfall Strings", gross: "SGD 12,180", net: "SGD 11,560", status: "Paid" },
  { date: "17/07/2026", events: "Chamber Series: Rain Studies", gross: "SGD 11,076", net: "SGD 10,520", status: "Paid" },
  { date: "10/07/2026", events: "Chamber Series · Monsoon presale", gross: "SGD 6,240", net: "SGD 5,925", status: "Paid" },
];

export const MARKETING_TOOLS = [
  { kind: "Email", name: "Zone B scarcity blast", meta: "8,912 contacts · 41% open rate" },
  { kind: "Promo codes", name: "SEASON2", meta: "15% off Zone C · 62 redeemed" },
  { kind: "Tracking links", name: "IG story swipe-up", meta: "1,204 clicks · 96 sales" },
  { kind: "Audience", name: "Neon Circus S1 attendees", meta: "3,410 people · exportable" },
];

export const REPORTS = [
  { name: "Sales by ticket tier", desc: "Revenue and volume per tier, with sell-through and remaining inventory." },
  { name: "Payment method mix", desc: "Split across WeChat Pay, Alipay, cards and wallets, by currency." },
  { name: "Attendee list", desc: "Names, tiers, check-in status and access notes for the door team." },
  { name: "Search attribution", desc: "Sessions that started in search and ended in a sale." },
  { name: "Agent deflection", desc: "Questions answered, escalated and unanswered, per event." },
  { name: "Commission recaptured", desc: "Own-platform cost against the 18% third-party midpoint, monthly." },
];

export const TEAM = [
  { initials: "EZ", name: "Edward Zhang", role: "Owner" },
  { initials: "PR", name: "Priya Raman", role: "Box office" },
  { initials: "KS", name: "Kelvin Soh", role: "Marketing" },
];

export const TRANSCRIPTS = [
  { q: '"Where\'s Zone B?" · English', status: "Resolved" },
  { q: '"我可以用微信支付吗?" · 中文', status: "Resolved" },
  { q: '"Is there step-free access from Bayfront?"', status: "Resolved" },
  { q: '"Can I bring a service dog into Zone A?"', status: "Escalated" },
];

export const SCENARIOS = [
  { name: "Conservative", tickets: "800 / mo", sales: "S$54,400", third: "−S$9,790", own: "−S$2,250", saved: "+S$7,540", h: "13%" },
  { name: "Base case", tickets: "2,000 / mo", sales: "S$176,000", third: "−S$31,680", own: "−S$6,980", saved: "+S$24,700", h: "43%" },
  { name: "Growth", tickets: "4,200 / mo", sales: "S$411,600", third: "−S$74,090", own: "−S$16,090", saved: "+S$58,000", h: "100%" },
];

export const LEADERBOARD = PARTNERS.slice(0, 5).map((p) => ({
  initials: p.initials,
  name: p.name,
  fees: `SGD ${(2 + p.events).toLocaleString("en-SG")},400`,
}));

export const GROWTH_BARS = [1, 2, 2, 3, 4, 5, 6, 8];

export const GEN_FIELDS: Record<string, [string, string]> = {
  title: ["Machi Live: Neon Circus — Second Season", "Neon Circus: The Second Season"],
  summary: [
    "A 150-minute promenade circus for 400 people a night, staged across three neon-lit rooms at Marina Bay Sands.",
    "Six acts, three rooms, one moving audience. Neon Circus returns to Marina Bay Sands for a second season.",
  ],
  description: [
    "Neon Circus is a promenade show built for movement. Audiences follow six acts through three rooms — an aerial rig suspended over a water tank, a contortion floor lit only by neon tube, and a live seven-piece band in the round. Nothing is staged front-on; you choose where to stand and what to watch.",
    "The second season of Neon Circus adds a fourth act and a longer band set. The show runs as a promenade: 400 people move through three rooms over 150 minutes, following the acts rather than sitting in front of them. Zone B, along the water tank, is the closest you can get to the aerial rig.",
  ],
  agenda: [
    "19:15 Doors · 20:00 Aerial rig · 20:50 Contortion floor · 21:40 Live band in the round · 22:30 Curtain",
    "19:00 Doors and neon corridor · 19:45 Opening act · 20:40 Aerial rig · 21:30 Band set · 22:25 Curtain",
  ],
  seo: [
    "Neon Circus Tickets Singapore | Marina Bay Sands | Machi Live",
    "Neon Circus 2026 — Immersive Circus at Marina Bay Sands | Machi",
  ],
  tiers: [
    "Zone A S$118 · Zone B S$68 · Zone C S$48",
    "Zone A S$128 · Zone B S$78 · Zone C S$52 · Rush S$38",
  ],
};

export const GEN_FIELD_ORDER = ["title", "summary", "description", "agenda", "tiers", "seo"] as const;

export const GEN_FIELD_LABELS: Record<string, string> = {
  title: "Event title",
  summary: "140-character summary",
  description: "Long description",
  agenda: "Agenda",
  tiers: "Suggested ticket tiers",
  seo: "SEO title",
};

export const GEN_STEPS = [
  "Writing your event description…",
  "Building your schedule…",
  "Drafting your FAQ…",
  "Suggesting ticket tiers…",
  "Optimising for search…",
];

export const HELP_ARTICLES = [
  { slug: "find-your-tickets", name: "Find your tickets", desc: "Where eTickets live, and how to resend them." },
  { slug: "refunds-and-transfers", name: "Refunds and transfers", desc: "What each organiser can and cannot do." },
  { slug: "wechat-pay-alipay", name: "Paying with WeChat Pay or Alipay", desc: "QR checkout, timeouts and confirmations." },
  { slug: "accessibility", name: "Accessibility at events", desc: "Companion seats, step-free routes, service animals." },
  { slug: "following-organisers", name: "Following organisers", desc: "How follows shape what search shows you." },
  { slug: "selling-on-machi", name: "Selling on Machi", desc: "Onboarding, Stripe and the 5% platform fee." },
];

/** Deterministic bar heights for the sales-trend chart. */
export function chartBars(range: "30" | "60" | "90") {
  const n = range === "90" ? 30 : range === "60" ? 20 : 14;
  return Array.from({ length: n }, (_, i) => {
    const h = 18 + ((i * 37) % 62) + (i > n - 4 ? 18 : 0);
    return { height: Math.min(h, 96), recent: i > n - 4 };
  });
}
