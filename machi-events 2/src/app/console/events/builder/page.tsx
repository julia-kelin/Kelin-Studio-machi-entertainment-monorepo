"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GEN_FIELDS, GEN_FIELD_LABELS, GEN_FIELD_ORDER } from "@/lib/data/console";

type Key = (typeof GEN_FIELD_ORDER)[number];

export default function BuilderPage() {
  const router = useRouter();
  const [variant, setVariant] = useState<Record<string, 0 | 1>>({});
  const [accepted, setAccepted] = useState<Record<string, boolean>>({});

  const acceptAll = () =>
    setAccepted(Object.fromEntries(GEN_FIELD_ORDER.map((k) => [k, true])));

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div
        className="row-wrap"
        style={{
          gap: 12,
          padding: "14px 18px",
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-dark)",
          color: "#fff",
        }}
      >
        <span style={{ fontSize: 14 }}>Draft ready in 12 seconds. Review and publish.</span>
        <button
          type="button"
          className="astra-btn astra-btn--outline-on-dark astra-btn--sm spacer"
          onClick={acceptAll}
        >
          Accept all
        </button>
      </div>

      <h1 className="m-disp astra-display-sm" style={{ margin: "32px 0 8px" }}>
        Build event page
      </h1>
      <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--body)" }}>
        Every field below is a draft. Accept it, regenerate an alternative, or edit it yourself.
      </p>

      <div className="stack" style={{ gap: 16 }}>
        {GEN_FIELD_ORDER.map((k: Key) => {
          const isAccepted = !!accepted[k];
          return (
            <div key={k} className="astra-card astra-card--flat">
              <div className="row-wrap" style={{ gap: 12 }}>
                <span className="astra-caption-strong">{GEN_FIELD_LABELS[k]}</span>
                <span
                  style={{
                    minHeight: 22,
                    padding: "0 9px",
                    display: "inline-flex",
                    alignItems: "center",
                    borderRadius: "var(--radius-pill)",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: isAccepted ? "var(--surface-strong)" : "var(--primary)",
                    color: "var(--on-primary)",
                  }}
                >
                  {isAccepted ? "Accepted" : "Draft"}
                </span>
                <div className="row spacer" style={{ gap: 8 }}>
                  <button
                    type="button"
                    className="astra-btn astra-btn--outline astra-btn--sm"
                    onClick={() => setAccepted((a) => ({ ...a, [k]: true }))}
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="astra-btn astra-btn--outline astra-btn--sm"
                    onClick={() => {
                      setVariant((v) => ({ ...v, [k]: v[k] === 0 || v[k] === undefined ? 1 : 0 }));
                      setAccepted((a) => ({ ...a, [k]: false }));
                    }}
                  >
                    Regenerate
                  </button>
                  <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
                    Edit
                  </button>
                </div>
              </div>
              <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.55, color: "var(--ink)" }}>
                {GEN_FIELDS[k][variant[k] ?? 0]}
              </p>
            </div>
          );
        })}
      </div>

      <div className="astra-card astra-card--flat" style={{ marginTop: 24 }}>
        <div className="astra-caption-strong">Date and location</div>
        <div className="date-grid">
          <label className="astra-field">
            Date *
            <input className="astra-input" defaultValue="01/08/2026" />
          </label>
          <label className="astra-field">
            Start *
            <input className="astra-input" defaultValue="20:00" />
          </label>
          <label className="astra-field">
            End
            <input className="astra-input" defaultValue="22:30" />
          </label>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 12, color: "var(--muted)" }}>
          (GMT+0800) Singapore Time · en-SG · DD/MM/YYYY
        </p>
        <div className="row-wrap" style={{ marginTop: 16, gap: 8 }}>
          <button type="button" className="astra-btn astra-btn--sm" style={{ border: "2px solid var(--ink)", background: "var(--canvas)", color: "var(--ink)" }}>
            Venue
          </button>
          <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
            Online event
          </button>
          <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
            To be announced
          </button>
        </div>
        <label className="astra-field" style={{ marginTop: 16 }}>
          Venue *
          <input className="astra-input" defaultValue="Pavilion 3, Marina Bay Sands, Singapore 018956" />
        </label>
      </div>

      <div className="builder-foot">
        <button
          type="button"
          className="astra-btn astra-btn--outline astra-btn--stack"
          onClick={() => router.push("/console/events")}
        >
          Save draft
        </button>
        <button
          type="button"
          className="astra-btn astra-btn--primary astra-btn--stack"
          onClick={() => router.push("/console/events/tickets")}
        >
          Add tickets
        </button>
      </div>

      <style jsx>{`
        .date-grid {
          margin-top: 14px;
          display: grid;
          grid-template-columns: minmax(0, 280px) 130px 130px;
          gap: 12px;
        }
        @media (max-width: 640px) {
          .date-grid {
            grid-template-columns: 1fr 1fr;
          }
          .date-grid > :global(label:first-child) {
            grid-column: 1 / -1;
          }
        }
        .builder-foot {
          margin-top: 32px;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          position: sticky;
          bottom: 0;
          background: var(--canvas);
          padding: 16px 0;
          padding-bottom: calc(16px + var(--safe-b));
          border-top: 1px solid var(--hairline);
        }
        @media (max-width: 520px) {
          .builder-foot > :global(button) {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
}
