/**
 * Per-event detail pages. `neon-circus` is fully authored; every other event
 * derives a plausible detail record from its list metadata — same behaviour as
 * the prototype's `detailFor()`.
 */
import { EVENTS, MachiEvent, getEvent } from "./events";

export interface Tier {
  id: string;
  name: string;
  price: number;
  left: number;
  note: string;
}

export interface EventDetail {
  ev: MachiEvent;
  dateFull: string;
  address: string;
  overview: string[];
  highlights: [string, string][];
  refund: string;
  tiers: Tier[];
  lineup: [string, string][];
  agenda: [string, string][];
  faqs: [string, string][];
}

const AUTHORED: Record<string, Omit<EventDetail, "ev">> = {
  "neon-circus": {
    dateFull: "Saturday 1 August 2026 · 20:00 – 22:30 GMT+8",
    address:
      "Pavilion 3, Marina Bay Sands, 10 Bayfront Avenue, Singapore 018956",
    overview: [
      "Neon Circus is a 150-minute promenade show for 400 people a night. Six acts move through three rooms — an aerial rig over the water tank, a contortion floor lit only by neon tube, and a live seven-piece band in the round.",
      "Audiences move with the show rather than sitting through it. Zone B is the closest standing-and-perch zone to the aerial rig; Zone C sits on the raised bank with a full view of all three rooms.",
      "Machi produces Neon Circus in-house. Every ticket is sold on Machi, and the door list, the seat map and the customer relationship stay with the company that made the show.",
    ],
    highlights: [
      ["Duration", "2 hours 30 minutes"],
      ["Age", "13 and over"],
      ["Format", "Promenade · standing and perch seating"],
      ["Parking", "B2 Bayfront car park, S$12 flat evening rate"],
      ["Doors", "19:15, show starts 20:00 sharp"],
    ],
    refund:
      "Full refund up to 7 days before the event. Between 7 days and 48 hours, a 50% refund or a free transfer to any other Neon Circus date. No refunds inside 48 hours, but tickets are transferable to another name through My Tickets.",
    tiers: [
      { id: "a", name: "Zone A · Rig side", price: 118, left: 12, note: "Closest to the aerial rig, standing" },
      { id: "b", name: "Zone B · Water tank", price: 68, left: 2, note: "Perch seating, best view of the contortion floor" },
      { id: "c", name: "Zone C · Raised bank", price: 48, left: 34, note: "Seated, full view of all three rooms" },
      { id: "d", name: "Standing rush", price: 38, left: 0, note: "Released two hours before doors" },
    ],
    lineup: [
      ["Ade Kusuma", "Aerialist · Zone A rig"],
      ["Siti Nurhaliza Rahman", "Contortion lead"],
      ["The Kallang Seven", "Live band, in the round"],
      ["Marcus Tan", "Lighting and neon design"],
    ],
    agenda: [
      ["19:15", "Doors, bar and neon corridor open"],
      ["20:00", "Room one — aerial rig"],
      ["20:50", "Room two — contortion floor"],
      ["21:40", "Room three — The Kallang Seven, in the round"],
      ["22:30", "Curtain"],
    ],
    faqs: [
      ["How do I get there?", "Bayfront MRT (CE1/DT16), Exit B, then follow the Pavilion signs for four minutes. Drop-off is at the Bayfront Avenue turning circle."],
      ["Is it wheelchair accessible?", "Yes. Zone C has six wheelchair spaces with a companion seat each, and there is a step-free route from Bayfront MRT Exit B. Email access@machi.sg to reserve."],
      ["Can I bring a bag?", "Bags up to 30 × 20 cm are allowed. Larger bags go to the free cloakroom at the Pavilion 3 entrance."],
      ["What is the refund policy?", "Full refund up to 7 days before, 50% or a free date transfer up to 48 hours before, transferable after that."],
      ["Where is Zone B?", "Zone B is the perch seating along the water tank, entered through the neon corridor on your left after the doors."],
      ["我可以用微信支付吗?", "可以。结账时可选择微信支付或支付宝，扫码后即时确认，票券会以电子票形式发送。"],
    ],
  },
};

export function detailFor(id: string): EventDetail {
  const ev = getEvent(id);
  const authored = AUTHORED[ev.id];
  if (authored) return { ...authored, ev };

  const base = Math.max(ev.from, 20);
  return {
    ev,
    dateFull: `${ev.dateLabel} 2026 · ${ev.time} GMT+8`,
    address: `${ev.venue}, ${ev.city}`,
    overview: [
      `${ev.title} runs at ${ev.venue} on ${ev.dateLabel}. ${ev.org} presents it on Machi, and handles its own door list, pricing and payouts.`,
      "Doors open 45 minutes before the start time. Tickets are electronic and transferable through My Tickets up to two hours before the event.",
    ],
    highlights: [
      ["Duration", "2 hours"],
      ["Age", "All ages"],
      ["Format", `In person · ${ev.cat}`],
      ["Parking", "Paid parking within a 5 minute walk"],
      ["Doors", "45 minutes before start"],
    ],
    refund:
      "Full refund up to 7 days before the event. 50% or a free transfer up to 48 hours before. Tickets remain transferable after that.",
    tiers: [
      { id: "a", name: "Premium", price: base + 40, left: 18, note: "Front section" },
      { id: "b", name: "Standard", price: base, left: 46, note: "General admission" },
      { id: "c", name: "Concession", price: Math.max(base - 12, 8), left: 9, note: "Students and seniors" },
    ],
    lineup: [
      [`${ev.org} company`, "Presenting organiser"],
      ["Guest performers", "Announced two weeks before"],
    ],
    agenda: [
      [ev.time, "Doors and bar"],
      ["+30 min", "Main programme"],
      ["+2 hours", "Curtain"],
    ],
    faqs: [
      ["How do I get there?", `${ev.venue} — nearest MRT is a short walk, and taxi drop-off is at the main entrance.`],
      ["Is it wheelchair accessible?", "Yes, with step-free access and companion seating. Email access@machi.sg to reserve."],
      ["What is the refund policy?", "Full refund up to 7 days before, 50% or a date transfer up to 48 hours before."],
      ["我可以用微信支付吗?", "可以。结账时可选择微信支付或支付宝，扫码后即时确认。"],
    ],
  };
}

/** Seed questions for the per-event question desk. */
export function agentScript(d: EventDetail) {
  const findFaq = (needle: string, fallback: string) =>
    (d.faqs.find((f) => f[0].includes(needle)) ?? ["", fallback])[1];
  return [
    { q: "How do I get there?", a: d.faqs[0][1] },
    { q: "What's the refund policy?", a: d.refund },
    {
      q: "Is it wheelchair accessible?",
      a: findFaq("wheelchair", "Yes — step-free access and companion seating are available."),
    },
    {
      q: "Where's Zone B?",
      a: findFaq("Zone B", "Zone naming is on the seat map in the purchase panel — Zone B sits mid-room."),
    },
    {
      q: "我可以用微信支付吗?",
      a: `可以。${d.ev.title} 支持微信支付和支付宝。结账时选择微信支付，扫描二维码后约 2 秒确认，电子票会立即发送到您的邮箱和 My Tickets。`,
    },
  ];
}

export const relatedTo = (ev: MachiEvent) =>
  [
    ...EVENTS.filter((e) => e.id !== ev.id && e.cat === ev.cat).slice(0, 3),
    ...EVENTS.filter((e) => e.id !== ev.id && e.cat !== ev.cat).slice(0, 3),
  ].slice(0, 3);
