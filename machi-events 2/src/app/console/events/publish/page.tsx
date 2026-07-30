"use client";

import { useRouter } from "next/navigation";

export default function PublishPage() {
  const router = useRouter();
  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <div
        className="row-wrap"
        style={{
          gap: 16,
          alignItems: "flex-start",
          padding: "16px 18px",
          border: "1px solid var(--hairline)",
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-soft)",
        }}
      >
        <span
          style={{
            width: 24,
            height: 24,
            flex: "0 0 24px",
            borderRadius: "var(--radius-full)",
            background: "var(--ink)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
          }}
        >
          !
        </span>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div className="astra-title-sm">One thing left before you can publish</div>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--body)" }}>
            Zone A has no sales end date, so it would stay on sale after the show starts.
          </p>
        </div>
        <button
          type="button"
          className="astra-btn astra-btn--outline-ink astra-btn--sm astra-btn--stack"
          onClick={() => router.push("/console/events/tickets")}
        >
          Complete setup
        </button>
      </div>

      <h1 className="m-disp astra-display-sm" style={{ margin: "32px 0 8px" }}>
        Your event is almost ready to publish
      </h1>
      <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--body)" }}>
        Check the details below. Publishing puts it live on Machi and in search results immediately.
      </p>

      <div className="grid-2">
        <div className="astra-card astra-card--flat">
          <div style={{ border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
            <div
              style={{
                height: 120,
                background: "linear-gradient(135deg,#16181C,#0A0B0D)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: 22,
                color: "#fff",
              }}
            >
              NEON CIRCUS
            </div>
            <div style={{ padding: 16 }}>
              <div className="astra-title-sm">Neon Circus — Second Season</div>
              <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>
                Sat 1 Aug 2026, 20:00 · Pavilion 3, Marina Bay Sands
              </div>
              <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
                3 tiers · 500 capacity · 0 sold
              </div>
            </div>
          </div>
          <label className="astra-field" style={{ marginTop: 16 }}>
            Organised by
            <select className="astra-input">
              <option>Esplanade Presents</option>
              <option>Machi Originals</option>
            </select>
          </label>
        </div>

        <div className="astra-card astra-card--flat" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="astra-caption-strong">Event type and category</div>
          <label className="astra-field">
            Type
            <select className="astra-input">
              <option>Performance</option>
              <option>Festival</option>
            </select>
          </label>
          <label className="astra-field">
            Category
            <select className="astra-input">
              <option>Immersive</option>
              <option>Theatre</option>
            </select>
          </label>
          <label className="astra-field">
            Tags
            <input className="astra-input" defaultValue="circus, promenade, marina bay, late night" />
          </label>
        </div>
      </div>

      <div className="row-wrap" style={{ marginTop: 32, justifyContent: "flex-end" }}>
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
          onClick={() => router.push("/console")}
        >
          Publish now
        </button>
      </div>
    </div>
  );
}
