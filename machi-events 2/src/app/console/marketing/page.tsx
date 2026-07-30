import { MARKETING_TOOLS } from "@/lib/data/console";
import { PageHead } from "@/components/console/Pieces";

export default function MarketingPage() {
  return (
    <div style={{ maxWidth: 1000 }}>
      <PageHead
        title="Marketing"
        sub="Your buyer list belongs to you. 8,912 contacts collected on Machi since March."
      />
      <div className="grid-2" style={{ marginTop: 24 }}>
        <div
          className="astra-card astra-card--flat"
          style={{ border: "2px solid var(--ink)", background: "var(--surface-dark)", color: "#fff" }}
        >
          <span className="astra-title-md" style={{ color: "#fff" }}>
            Campaign copy generator
          </span>
          <p style={{ margin: "12px 0 16px", fontSize: 13, color: "var(--on-dark-soft)" }}>
            Drafts subject lines and body copy from the event page, in your tone, in three languages.
          </p>
          <div
            style={{
              background: "var(--surface-dark-elevated)",
              borderRadius: "var(--radius-md)",
              padding: 16,
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            <div
              className="astra-mono"
              style={{
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--primary)",
                marginBottom: 8,
              }}
            >
              Draft subject line
            </div>
            Zone B is down to 2 seats — Neon Circus, Saturday
          </div>
          <button type="button" className="astra-btn astra-btn--primary astra-btn--sm" style={{ marginTop: 16 }}>
            Generate another
          </button>
        </div>

        <div className="grid-2" style={{ gap: 16 }}>
          {MARKETING_TOOLS.map((m) => (
            <div
              key={m.name}
              className="astra-card astra-card--flat"
              style={{ display: "flex", flexDirection: "column", gap: 8 }}
            >
              <span
                className="astra-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                {m.kind}
              </span>
              <span className="astra-title-sm">{m.name}</span>
              <span style={{ fontSize: 12, color: "var(--body)" }}>{m.meta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
