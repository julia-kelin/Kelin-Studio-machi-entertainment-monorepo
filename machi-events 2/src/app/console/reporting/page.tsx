import { REPORTS, SCENARIOS } from "@/lib/data/console";
import { PageHead } from "@/components/console/Pieces";
import { ScenarioChart } from "@/components/console/ScenarioChart";

export default function ReportingPage() {
  return (
    <div style={{ maxWidth: 1000 }}>
      <PageHead title="Reporting" />
      <div className="astra-tabs" style={{ marginTop: 20 }}>
        <button type="button" className="astra-tab is-active">
          Analytics
        </button>
        <button type="button" className="astra-tab">
          Sales
        </button>
        <button type="button" className="astra-tab">
          Attendees
        </button>
        <button type="button" className="astra-tab">
          Box office
        </button>
      </div>

      <div className="astra-card astra-card--flat" style={{ marginTop: 24, border: "2px solid var(--ink)" }}>
        <h2 className="astra-title-md">Commission recaptured</h2>
        <p style={{ margin: "8px 0 20px", fontSize: 13, color: "var(--body)" }}>
          Own-platform cost of ~4% all-in against a third-party marketplace at 18%. Assumes Stripe
          Singapore 3.4% + S$0.50, +1% international cards. Sample data.
        </p>
        <ScenarioChart scenarios={SCENARIOS} showSplit />
        <p style={{ margin: "20px 0 0", fontSize: 13, color: "var(--body)" }}>
          Base case annualised:{" "}
          <span className="astra-mono" style={{ color: "var(--ink)" }}>
            S$296,000 a year
          </span>{" "}
          back into the business, before partner fees.
        </p>
      </div>

      <div className="grid-3" style={{ marginTop: 24, gap: 16 }}>
        {REPORTS.map((r) => (
          <div
            key={r.name}
            className="astra-card astra-card--flat"
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span className="astra-title-sm">{r.name}</span>
            <span style={{ fontSize: 12, lineHeight: 1.5, color: "var(--body)" }}>{r.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
