"use client";

import { useParams } from "next/navigation";
import { EVENTS } from "@/lib/data/events";
import { getPartner } from "@/lib/data/partners";
import { EventCard } from "@/components/events/EventCard";
import s from "./organiser.module.css";

export default function OrganiserPage() {
  const { id } = useParams<{ id: string }>();
  const p = getPartner(id);
  const events = EVENTS.filter((e) => e.org === p.name);

  const stats = [
    { label: "Followers", value: p.followers },
    { label: "Events", value: String(p.events) },
    { label: "Hosting since", value: "2023" },
    { label: "Total attendees", value: "48,200" },
  ];

  return (
    <section aria-label="Organiser profile" style={{ padding: "0 0 var(--rhythm)" }}>
      <div className={s.cover} />
      <div className="container">
        <div className={s.head}>
          <span className={s.plate}>{p.initials}</span>
          <div className={s.headBody}>
            <h1 className="m-disp astra-display-md">{p.name}</h1>
            <div className={s.stats}>
              {stats.map((st) => (
                <div key={st.label} className={s.stat}>
                  <div className={s.statLabel}>{st.label}</div>
                  <div className="astra-number" style={{ fontSize: 20, marginTop: 6 }}>
                    {st.value}
                  </div>
                </div>
              ))}
            </div>
            <p style={{ margin: "20px 0 0", maxWidth: 640, fontSize: 15, lineHeight: 1.6, color: "var(--body)" }}>
              {p.bio} Every ticket is sold on Machi, and funds settle direct to this organiser&apos;s
              own Stripe account.
            </p>
          </div>
          <div className={s.actions}>
            <button type="button" className="astra-btn astra-btn--primary">
              Follow
            </button>
            <button type="button" className="astra-btn astra-btn--outline">
              Contact
            </button>
          </div>
        </div>

        <div className={s.tabRow}>
          <button type="button" className={[s.tab, s.tabOn].join(" ")}>
            Upcoming
          </button>
          <button type="button" className={s.tab}>
            Past
          </button>
          <div className="astra-tabs spacer" style={{ marginBottom: 8 }}>
            <button type="button" className="astra-tab is-active">
              Grid
            </button>
            <button type="button" className="astra-tab">
              Calendar
            </button>
          </div>
        </div>

        {events.length > 0 ? (
          <div className="grid-cards" style={{ marginTop: 32 }}>
            {events.map((ev) => (
              <EventCard key={ev.id} ev={ev} />
            ))}
          </div>
        ) : (
          <div
            className="astra-card"
            style={{ marginTop: 32, textAlign: "center", padding: "clamp(32px,7vw,64px)" }}
          >
            <div className="astra-title-md">Nothing on sale right now</div>
            <p style={{ margin: "12px auto 20px", maxWidth: 420, fontSize: 14, color: "var(--body)" }}>
              This organiser&apos;s next season hasn&apos;t been announced. Follow them and Machi
              will tell you first.
            </p>
            <button type="button" className="astra-btn astra-btn--ink">
              Follow {p.name}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
