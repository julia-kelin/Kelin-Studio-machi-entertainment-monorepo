"use client";

import { useRouter } from "next/navigation";

export default function PreviewPage() {
  const router = useRouter();
  return (
    <div>
      <div
        className="row-wrap"
        style={{
          gap: 16,
          padding: "12px 16px",
          border: "1px solid var(--hairline)",
          borderRadius: "var(--radius-lg)",
          background: "var(--surface-soft)",
        }}
      >
        <span className="astra-title-sm">Event preview</span>
        <button
          type="button"
          className="astra-btn astra-btn--text"
          onClick={() => router.push("/console")}
        >
          Close preview
        </button>
        <div className="astra-tabs spacer">
          <button type="button" className="astra-tab is-active">
            Desktop
          </button>
          <button type="button" className="astra-tab">
            Mobile
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: 20,
          border: "1px solid var(--hairline)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
        }}
      >
        <div
          className="row-wrap"
          style={{ padding: "14px 20px", background: "var(--surface-dark)", color: "#fff", gap: 16 }}
        >
          <span style={{ fontSize: 13 }}>Need to make some updates?</span>
          <button
            type="button"
            className="astra-btn astra-btn--outline-on-dark astra-btn--sm"
            onClick={() => router.push("/console/events/builder")}
          >
            Edit event
          </button>
        </div>
        <div
          style={{
            height: "clamp(180px,30vw,280px)",
            background: "linear-gradient(135deg,#16181C,#0A0B0D)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: "0 16px",
            textAlign: "center",
          }}
        >
          <span
            className="astra-mono"
            style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--primary)" }}
          >
            IMMERSIVE · SINGAPORE
          </span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px,7vw,56px)",
              letterSpacing: "-2px",
              color: "#fff",
            }}
          >
            NEON CIRCUS
          </span>
        </div>
        <div style={{ padding: "var(--space-lg)" }}>
          <div className="astra-title-lg">Neon Circus — Second Season</div>
          <p style={{ margin: "10px 0 0", fontSize: 14, color: "var(--body)" }}>
            Sat 1 Aug 2026, 20:00 GMT+8 · Pavilion 3, Marina Bay Sands · From SGD 48
          </p>
          <button
            type="button"
            className="astra-btn astra-btn--primary astra-btn--stack"
            style={{ marginTop: 16 }}
            onClick={() => router.push("/events/neon-circus")}
          >
            Open the live fan view
          </button>
        </div>
      </div>
    </div>
  );
}
