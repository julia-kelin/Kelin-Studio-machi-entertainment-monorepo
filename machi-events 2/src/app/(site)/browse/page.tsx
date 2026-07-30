"use client";

import Link from "next/link";
import { CATEGORIES, EVENTS, categorySlug } from "@/lib/data/events";
import { PARTNERS } from "@/lib/data/partners";
import { useApp } from "@/lib/state/AppProvider";
import { EventCard } from "@/components/events/EventCard";
import s from "./browse.module.css";

export default function CityHubPage() {
  const { city, saved } = useApp();
  const inCity = EVENTS.filter((e) => e.city === city);
  const savedEvents = EVENTS.filter((e) => saved.includes(e.id));
  const activePartners = PARTNERS.filter((p) => p.status === "Active").length;

  return (
    <section aria-label="City hub" style={{ padding: "0 0 var(--rhythm)" }}>
      <div className={s.hero}>
        <div className="container">
          <span
            className="astra-mono"
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--primary)",
            }}
          >
            Things to do
          </span>
          <h1 className={["m-disp", s.heroTitle].join(" ")}>
            Best events in
            <br />
            {city}
          </h1>
          <p style={{ margin: "20px 0 0", maxWidth: 540, fontSize: 16, color: "var(--on-dark-soft)" }}>
            {inCity.length} events in {city} on sale now, across Machi Originals and{" "}
            {activePartners} partner organisers.
          </p>
          <div className="row-wrap" style={{ marginTop: 28 }}>
            <Link href="/search" className="astra-btn astra-btn--primary astra-btn--stack">
              Search events
            </Link>
            <Link href="/events" className="astra-btn astra-btn--outline-on-dark astra-btn--stack">
              Browse with filters
            </Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={s.filterBar}>
          <select aria-label="Date" className={s.pill} style={{ paddingRight: 36 }}>
            <option>Any date</option>
            <option>Today</option>
            <option>This weekend</option>
            <option>Next 30 days</option>
          </select>
          <span className={s.divider} />
          {CATEGORIES.map((c, i) => (
            <Link
              key={c}
              href={`/category/${categorySlug(c)}`}
              className={[s.pill, i === 0 ? s.pillOn : ""].join(" ")}
            >
              {c}
            </Link>
          ))}
        </div>

        {savedEvents.length > 0 && (
          <div className={s.panel} style={{ marginTop: 32, background: "var(--canvas)", border: "1px solid var(--hairline)" }}>
            <div className="section-head">
              <h2 className="astra-title-lg">Saved by you</h2>
              <span className="astra-mono" style={{ fontSize: 12, color: "var(--muted)" }}>
                {savedEvents.length} event{savedEvents.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid-cards">
              {savedEvents.map((ev) => (
                <EventCard key={ev.id} ev={ev} />
              ))}
            </div>
          </div>
        )}

        <div className={s.panel}>
          <div className="section-head">
            <h2 className="astra-title-lg">On sale in {city}</h2>
            <Link href="/search" style={{ fontSize: 14, fontWeight: 600 }}>
              Search events →
            </Link>
          </div>
          <div className="grid-cards">
            {(inCity.length ? inCity : EVENTS).map((ev) => (
              <EventCard key={ev.id} ev={ev} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
