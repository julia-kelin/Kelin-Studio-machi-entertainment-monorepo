"use client";

import { useRouter } from "next/navigation";

export default function CreateEventPage() {
  const router = useRouter();
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center", padding: "clamp(8px,3vw,32px) 0" }}>
      <h1 className="m-disp astra-display-sm">How do you want to build this event?</h1>
      <p style={{ margin: "12px 0 32px", fontSize: 15, color: "var(--body)" }}>
        Partners publish in minutes, not days. Start from a draft or build it section by section.
      </p>
      <div className="choice-grid">
        <button
          type="button"
          onClick={() => router.push("/console/events/draft")}
          style={{
            border: "2px solid var(--ink)",
            borderRadius: "var(--radius-xl)",
            padding: "clamp(20px,3vw,32px)",
            background: "var(--surface-dark)",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            textAlign: "left",
          }}
        >
          <span
            style={{
              minHeight: 24,
              padding: "0 10px",
              display: "inline-flex",
              alignItems: "center",
              alignSelf: "flex-start",
              borderRadius: "var(--radius-pill)",
              background: "var(--primary)",
              color: "var(--on-primary)",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Recommended
          </span>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px,3vw,30px)", letterSpacing: "-1px" }}>
            Draft it from a description
          </span>
          <span style={{ fontSize: 14, lineHeight: 1.55, color: "var(--on-dark-soft)" }}>
            Describe the show in a sentence. Machi drafts the title, summary, description, schedule,
            FAQ, ticket tiers and SEO — then hands you the builder with every field editable.
          </span>
          <span className="astra-mono" style={{ fontSize: 12, color: "var(--primary)" }}>
            Typical draft time: 12 seconds →
          </span>
        </button>

        <button
          type="button"
          onClick={() => router.push("/console/events/builder")}
          className="astra-card astra-card--hover"
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            textAlign: "left",
          }}
        >
          <span className="astra-title-md">Start from scratch</span>
          <span style={{ fontSize: 14, lineHeight: 1.55, color: "var(--body)" }}>
            Build the page section by section yourself. Every drafted field is still available as a
            suggestion later.
          </span>
        </button>
      </div>
      <style jsx>{`
        .choice-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
          gap: var(--space-lg);
          text-align: left;
        }
        @media (max-width: 860px) {
          .choice-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
