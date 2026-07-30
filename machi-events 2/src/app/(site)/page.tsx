"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EVENTS, HERO_IMAGE, WEEKEND_DATES } from "@/lib/data/events";
import { PARTNERS } from "@/lib/data/partners";
import { PROMPTS } from "@/lib/data/search";
import { useApp } from "@/lib/state/AppProvider";
import { CITIES } from "@/lib/data/events";
import { EventCard, RailItem } from "@/components/events/EventCard";
import { EventRail } from "@/components/events/EventRail";
import { CategoryStrip } from "@/components/events/CategoryStrip";
import { DestinationRail } from "@/components/events/DestinationRail";
import { Search } from "@/components/ui/Icons";
import s from "./home.module.css";

export default function HomePage() {
  const router = useRouter();
  const { city, setCity } = useApp();
  const [q, setQ] = useState("");

  const go = (term: string) =>
    router.push(`/search?q=${encodeURIComponent(term.trim() || PROMPTS[0])}`);

  const inCity = EVENTS.filter((e) => e.city === city);
  const homeGrid = inCity.slice(0, 4);
  const weekend = EVENTS.filter((e) => WEEKEND_DATES.includes(e.dateLabel));
  const originals = EVENTS.filter((e) => e.original).slice(0, 4);
  const spotlight = PARTNERS.slice(0, 4);

  return (
    <>
      {/* ---------------------------------------------------------- Hero --- */}
      <section className={s.hero} aria-label="Search Machi">
        <div aria-hidden="true" className={s.heroImg} style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
        <div aria-hidden="true" className={s.heroScrim} />
        <div className={s.heroInner}>
          <span className="astra-overline-dark">Live events in Singapore</span>
          <h1 className={["m-disp", s.heroTitle].join(" ")}>Find your next night out.</h1>
          <p className={s.heroSub}>
            Concerts, theatre, comedy and family shows across Singapore and the region — booked
            direct from the people who put them on.
          </p>
          <form
            className={s.heroForm}
            onSubmit={(e) => {
              e.preventDefault();
              go(q);
            }}
          >
            <Search size={18} style={{ flex: "0 0 18px", color: "var(--ink)" }} className="hide-below-sm" />
            <input
              className={s.heroInput}
              aria-label="Search events"
              placeholder="Search events, artists or venues"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit" className={s.heroSubmit}>
              Search
            </button>
          </form>
          <div className={s.chips}>
            {PROMPTS.map((p) => (
              <button key={p} type="button" className={s.chip} onClick={() => go(p)}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- Categories --- */}
      <section aria-label="Categories" style={{ padding: "clamp(36px,5vw,56px) 0 40px" }}>
        <div className="container">
          <CategoryStrip />
        </div>
      </section>

      {/* ----------------------------------------------- Happening now ----- */}
      <section aria-labelledby="m-sg" style={{ padding: "8px 0 0" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="astra-overline">Happening now</span>
              <h2 id="m-sg" className="m-disp astra-display-md" style={{ marginTop: 12 }}>
                Happening in {city}
              </h2>
            </div>
            <div className="row-wrap">
              <label htmlFor="m-loc" className="astra-caption hide-below-sm">
                Showing events in
              </label>
              <select
                id="m-loc"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                  height: 42,
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--radius-pill)",
                  background: "var(--canvas)",
                  padding: "0 14px",
                  fontSize: 14,
                  color: "var(--ink)",
                }}
              >
                {CITIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <Link href="/events" style={{ fontSize: 14, fontWeight: 600 }}>
                All events →
              </Link>
            </div>
          </div>
          <div className="grid-cards">
            {(homeGrid.length ? homeGrid : EVENTS.slice(0, 4)).map((ev) => (
              <EventCard key={ev.id} ev={ev} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ This weekend ----- */}
      <section aria-labelledby="m-wknd" style={{ padding: "var(--rhythm-sm) 0 0" }}>
        <div className="container">
          <EventRail title="This weekend" titleId="m-wknd" seeAllHref="/events">
            {weekend.map((ev) => (
              <RailItem key={ev.id}>
                <EventCard ev={ev} />
              </RailItem>
            ))}
          </EventRail>
        </div>
      </section>

      {/* --------------------------------------------- Machi Originals ----- */}
      <section aria-labelledby="m-orig" className={s.originals}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: 32 }}>
            <div>
              <span className="astra-overline-dark">First party</span>
              <h2
                id="m-orig"
                className="m-disp astra-display-md"
                style={{ color: "#fff", marginTop: 12 }}
              >
                Machi Originals
              </h2>
              <p style={{ maxWidth: 520, margin: "16px 0 0", fontSize: 15, color: "var(--on-dark-soft)" }}>
                Shows Machi produces, sells and services itself. No marketplace commission, no
                reseller between the show and the room.
              </p>
            </div>
            <div className={s.originalsStats}>
              <div>
                <div className="astra-stat-value" style={{ color: "#fff", fontSize: 36 }}>
                  14
                </div>
                <div className="astra-stat-label">Originals in 2026</div>
              </div>
              <div>
                <div className="astra-stat-value" style={{ color: "#fff", fontSize: 36 }}>
                  92%
                </div>
                <div className="astra-stat-label">Average sell-through</div>
              </div>
            </div>
          </div>
          <div className="grid-cards">
            {originals.map((ev) => (
              <EventCard key={ev.id} ev={ev} />
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------- Partner spotlight ---- */}
      <section aria-labelledby="m-partners" style={{ padding: "var(--rhythm) 0 0" }}>
        <div className="container">
          <span className="astra-overline">The network</span>
          <div className="section-head" style={{ margin: "12px 0 32px" }}>
            <h2 id="m-partners" className="m-disp astra-display-md">
              Partner spotlight
            </h2>
            <Link href="/sell" style={{ fontSize: 14, fontWeight: 600 }}>
              Become a partner →
            </Link>
          </div>
          <div className="grid-cards">
            {spotlight.map((p) => (
              <div key={p.id} className={s.partnerCard}>
                <span className={s.partnerPlate}>{p.initials}</span>
                <div>
                  <div className="astra-title-sm">{p.name}</div>
                  <div className="astra-mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
                    {p.meta}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--body)" }}>{p.bio}</p>
                <Link
                  href={`/organiser/${p.id}`}
                  className="astra-btn astra-btn--outline astra-btn--sm"
                  style={{ marginTop: "auto" }}
                >
                  View organiser
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Organiser CTA ---- */}
      <section style={{ padding: "var(--rhythm) 0" }}>
        <div className="container">
          <div className={s.ctaBand}>
            <div className={s.ctaCopy}>
              <span className="astra-overline">For organisers</span>
              <h2 className="m-disp astra-display-md" style={{ marginTop: 12 }}>
                Keep what the marketplace takes.
              </h2>
              <p style={{ margin: "16px 0 0", maxWidth: 520, fontSize: 16, color: "var(--body)" }}>
                Machi charges partners about 5%. Third-party marketplaces charge 15–25%. Publish in
                minutes, connect your own Stripe account, and get paid direct.
              </p>
            </div>
            <div className={s.ctaSide}>
              <div className="row" style={{ gap: 32, alignItems: "flex-start" }}>
                <div>
                  <div className="astra-stat-value" style={{ fontSize: 36 }}>
                    ~5%
                  </div>
                  <div className="astra-stat-label">Machi platform fee</div>
                </div>
                <div>
                  <div className="astra-stat-value" style={{ fontSize: 36, color: "var(--muted)" }}>
                    18%
                  </div>
                  <div className="astra-stat-label">Typical third party</div>
                </div>
              </div>
              <div className="row-wrap">
                <Link href="/sell" className="astra-btn astra-btn--primary astra-btn--lg">
                  Sell with Machi
                </Link>
                <Link href="/pricing" className="astra-btn astra-btn--soft astra-btn--lg">
                  See the maths
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Destinations ---- */}
      <section aria-labelledby="m-dest" style={{ padding: "0 0 var(--rhythm)" }}>
        <div className="container">
          <h2 id="m-dest" className="astra-title-lg" style={{ marginBottom: 24 }}>
            Machi across the region
          </h2>
          <DestinationRail />
        </div>
      </section>
    </>
  );
}
