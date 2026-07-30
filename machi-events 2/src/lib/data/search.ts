/**
 * Scripted natural-language search. The prototype fakes an NLP layer: a query
 * is keyword-matched against a script, the script's constraint chips are shown
 * as removable filters, and the result list is whatever survives the chips.
 */
import { EVENTS, MachiEvent } from "./events";

export type ChipKind = "people" | "date" | "price" | "city" | "cat" | "time" | "hood";

export interface Chip {
  id: string;
  label: string;
  kind: ChipKind;
  val?: string | number | string[];
}

interface Script {
  keys: string[];
  chips: Chip[];
  note?: string;
  why: Record<string, string>;
}

export const PROMPTS = [
  "Anything fun for two this Saturday under S$80?",
  "Free things to do with kids on Sunday",
  "Late-night music near Clarke Quay",
  "Something immersive I can book tonight",
  "Comedy under S$40 this week",
];

const SCRIPTS: Script[] = [
  {
    keys: ["two", "saturday", "80"],
    chips: [
      { id: "p2", label: "2 people", kind: "people" },
      { id: "d1", label: "Sat 1 Aug", kind: "date", val: "Sat 1 Aug" },
      { id: "pr80", label: "Under S$80", kind: "price", val: 80 },
      { id: "csg", label: "Singapore", kind: "city", val: "Singapore" },
    ],
    why: {
      "neon-circus": "Saturday 20:00, S$68 for two in Zone B — the last pair on sale.",
      "clarke-quay-late": "Saturday 22:00 in Clarke Quay, S$38 a head, two-person tables available.",
      "sentosa-sunset": "Saturday 17:00 at Tanjong Beach, S$45 — earlier finish if you want dinner after.",
      "gillman-light": "Free walk-through, but it runs Sunday rather than Saturday.",
      "bugis-laughs": "Under S$80 for two, though it plays Thursday.",
      "comedy-cellar": "S$32 a ticket, late set — Saturday 15 August, not this one.",
      "bayfront-gala": "Saturday 19:00 at the Sands Ballroom — over your S$80 budget at S$148.",
      "esplanade-organ": "Saturday 19:30 at the Concert Hall, S$92 — just above your budget.",
    },
  },
  {
    keys: ["free", "kids", "sunday"],
    chips: [
      { id: "cf", label: "Family", kind: "cat", val: "Family" },
      { id: "d2", label: "Sun 2 Aug", kind: "date", val: "Sun 2 Aug" },
      { id: "csg", label: "Singapore", kind: "city", val: "Singapore" },
    ],
    why: {
      "family-lab": "Sunday 10:00, ages 4–12, six sessions across the day.",
      "gillman-light": "Free, Sunday evening, pram-friendly route.",
      "kids-panto": "Family panto with a Saturday 11:00 matinee.",
      "tiong-bahru-market": "Free entry, food stalls, runs into the evening.",
    },
  },
  {
    keys: ["late", "music", "clarke"],
    chips: [
      { id: "ln", label: "After 21:00", kind: "time", val: 21 },
      { id: "csg", label: "Singapore", kind: "city", val: "Singapore" },
      { id: "hood", label: "Clarke Quay area", kind: "hood", val: ["Clarke Quay", "Boat Quay", "Sultan"] },
    ],
    why: {
      "clarke-quay-late": "Warehouse 7, doors 22:00, five-minute walk from the MRT.",
      "kampong-glam-jazz": "Sultan Lounge, 21:00, a S$6 taxi from Clarke Quay.",
      "comedy-cellar": "Boat Quay Cellar, 22:30 late set.",
    },
  },
  {
    keys: ["immersive", "tonight"],
    chips: [
      { id: "ci", label: "Immersive", kind: "cat", val: "Immersive" },
      { id: "csg", label: "Singapore", kind: "city", val: "Singapore" },
    ],
    note: "Nothing immersive is on sale for tonight — the soonest is Saturday.",
    why: {
      "neon-circus": "Saturday 1 August, the nearest immersive date. 2 seats left in Zone B.",
      "machi-fireflies": "Wednesday 5 August, eight further dates after that.",
      "machi-nocturne": "Thursday 13 August at Old Kallang Airport, nine rooms.",
    },
  },
  {
    keys: ["comedy", "40"],
    chips: [
      { id: "cc", label: "Comedy", kind: "cat", val: "Comedy" },
      { id: "pr40", label: "Under S$40", kind: "price", val: 40 },
      { id: "csg", label: "Singapore", kind: "city", val: "Singapore" },
    ],
    why: {
      "bugis-laughs": "S$28, Thursday 20:30, two-for-one still running.",
      "comedy-cellar": "S$32, late set, Saturday 15 August.",
    },
  },
];

const SCARCITY: Record<string, string> = {
  "neon-circus": "has 2 seats left in Zone B",
  "esplanade-strings": "is 84% sold",
  "machi-monologues": "has 6 seats left in the round",
  "sentosa-sunset": "closes sales at 15:00 on Saturday",
  "clarke-quay-late": "has released a second room",
  "machi-fireflies": "has 11 seats across two dates",
};

export function pickScript(q: string): Script {
  const t = (q || "").toLowerCase();
  let best = SCRIPTS[0];
  let bestScore = 0;
  for (const sc of SCRIPTS) {
    const score = sc.keys.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = sc;
    }
  }
  return best;
}

export function filterByChips(chips: Chip[]): MachiEvent[] {
  return EVENTS.filter((e) =>
    chips.every((c) => {
      switch (c.kind) {
        case "date":
          return e.dateLabel === c.val;
        case "price":
          return e.from <= (c.val as number);
        case "city":
          return e.city === c.val;
        case "cat":
          return e.cat === c.val;
        case "time":
          return parseInt(e.time, 10) >= (c.val as number);
        case "hood":
          return (c.val as string[]).some((v) => e.venue.includes(v));
        default:
          return true;
      }
    })
  );
}

export function answerFor(list: MachiEvent[], note?: string): string {
  const n = list.length;
  let head =
    n === 0
      ? "No matches on sale right now."
      : `${n}${n === 1 ? " match. " : " matches. "}`;
  if (n > 0) {
    const top = list[0];
    head += `${top.title} ${SCARCITY[top.id] ?? "still has tickets on sale"}.`;
  }
  return (note ? note + " " : "") + head;
}
