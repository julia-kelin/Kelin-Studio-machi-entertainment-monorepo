/** Partner organisers on the Machi network. Ported from the prototype. */

export type PartnerStatus = "Active" | "Pending" | "Suspended";

export interface Partner {
  id: string;
  name: string;
  initials: string;
  followers: string;
  events: number;
  meta: string;
  bio: string;
  status: PartnerStatus;
}

export const PARTNERS: Partner[] = [
  {
    id: "esplanade",
    name: "Esplanade Presents",
    initials: "EP",
    followers: "8.9k",
    events: 12,
    meta: "8.9k followers · 12 events",
    bio: "Concert hall and theatre programming from the bay. On Machi since March 2026.",
    status: "Active",
  },
  {
    id: "kaki",
    name: "Kaki Comedy Club",
    initials: "KC",
    followers: "4.4k",
    events: 26,
    meta: "4.4k followers · 26 events",
    bio: "Weekly open mics and touring stand-up across Bugis and Boat Quay.",
    status: "Active",
  },
  {
    id: "island",
    name: "Island Sound Co.",
    initials: "IS",
    followers: "6.7k",
    events: 18,
    meta: "6.7k followers · 18 events",
    bio: "Beach and rooftop sound systems in Sentosa, Batam and Bintan.",
    status: "Active",
  },
  {
    id: "riverside",
    name: "Riverside Collective",
    initials: "RC",
    followers: "5.2k",
    events: 21,
    meta: "5.2k followers · 21 events",
    bio: "Late-night rooms along the Singapore River. Jazz, house, and basement tapes.",
    status: "Active",
  },
  {
    id: "bayfront",
    name: "Bayfront Events",
    initials: "BE",
    followers: "11.2k",
    events: 9,
    meta: "11.2k followers · 9 events",
    bio: "Large-format waterfront festivals and public programming.",
    status: "Active",
  },
  {
    id: "wayang",
    name: "Wayang Works",
    initials: "WW",
    followers: "2.8k",
    events: 14,
    meta: "2.8k followers · 14 events",
    bio: "Bilingual theatre and family pantomime, Drama Centre resident company.",
    status: "Pending",
  },
  {
    id: "causeway",
    name: "Causeway Sound",
    initials: "CS",
    followers: "4.9k",
    events: 11,
    meta: "4.9k followers · 11 events",
    bio: "Cross-border promoter working Johor Bahru and Kuala Lumpur.",
    status: "Pending",
  },
  {
    id: "heartland",
    name: "Heartland Makers",
    initials: "HM",
    followers: "7.1k",
    events: 31,
    meta: "7.1k followers · 31 events",
    bio: "Neighbourhood night markets and maker fairs. Suspended pending payout review.",
    status: "Suspended",
  },
];

export const getPartner = (id: string): Partner =>
  PARTNERS.find((p) => p.id === id) ?? PARTNERS[0];

export const partnerByName = (name: string): Partner | undefined =>
  PARTNERS.find((p) => p.name === name);
