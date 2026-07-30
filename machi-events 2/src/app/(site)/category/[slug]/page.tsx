"use client";

import { useParams } from "next/navigation";
import { CATEGORIES, EVENTS, categoryFromSlug } from "@/lib/data/events";
import { useApp } from "@/lib/state/AppProvider";
import { EventCard } from "@/components/events/EventCard";

export default function CategoryHubPage() {
  const { slug } = useParams<{ slug: string }>();
  const cat = categoryFromSlug(slug) ?? CATEGORIES[0];
  const { city } = useApp();
  const list = EVENTS.filter((e) => e.cat === cat);

  return (
    <section aria-label="Category hub" style={{ padding: "0 0 var(--rhythm)" }}>
      <div style={{ background: "var(--surface-strong)", padding: "clamp(44px,6.5vw,72px) 0" }}>
        <div className="container">
          <span className="astra-overline">Category</span>
          <h1 className="m-disp astra-display-xl" style={{ marginTop: 16 }}>
            {cat} in {city}
          </h1>
          <p style={{ margin: "16px 0 0", maxWidth: 520, fontSize: 16, color: "var(--body)" }}>
            Concert halls, beach systems, basement rooms and jazz lounges — from Machi Originals and
            the partner network.
          </p>
        </div>
      </div>
      <div className="container" style={{ paddingTop: 32 }}>
        <div className="row-wrap">
          <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
            Any date
          </button>
          <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
            Any price
          </button>
        </div>
        <div className="grid-cards" style={{ marginTop: 40 }}>
          {list.map((ev) => (
            <EventCard key={ev.id} ev={ev} />
          ))}
        </div>
        {list.length === 0 && (
          <p className="astra-body-md" style={{ marginTop: 32 }}>
            Nothing on sale in {cat} right now.
          </p>
        )}
      </div>
    </section>
  );
}
