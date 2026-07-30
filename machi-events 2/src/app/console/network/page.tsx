import { GROWTH_BARS, LEADERBOARD, SCENARIOS } from "@/lib/data/console";
import { PageHead, StatCard } from "@/components/console/Pieces";
import { ScenarioChart } from "@/components/console/ScenarioChart";

export default function NetworkOverviewPage() {
  return (
    <div style={{ maxWidth: 1100 }}>
      <PageHead
        overline="Machi admin"
        title="Platform overview"
        sub="Network-wide, all partners. Sample data."
      />

      <div className="grid-4-stat" style={{ marginTop: 24 }}>
        <StatCard label="Network GMV" value="1.42M" meta="SGD · last 30 days" />
        <StatCard label="Platform fees earned" value="71,040" meta="SGD · partner sales at 5%" />
        <StatCard label="Active partners" value="6" meta="2 pending approval" />
        <StatCard
          dark
          label="Commission recaptured"
          value="24,700"
          meta="SGD / month, base case · S$296k annualised"
        />
      </div>

      <div className="astra-card astra-card--flat" style={{ marginTop: 24 }}>
        <h2 className="astra-title-md">Commission recaptured vs third-party</h2>
        <p style={{ margin: "8px 0 20px", fontSize: 13, color: "var(--body)" }}>
          Machi&apos;s own-platform cost of ~4% against the 15–25% third-party band (18% midpoint).
        </p>
        <ScenarioChart scenarios={SCENARIOS} />
      </div>

      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="astra-card astra-card--flat">
          <h2 className="astra-title-md">Top partners by fees earned</h2>
          <div className="stack" style={{ marginTop: 16, gap: 12 }}>
            {LEADERBOARD.map((p) => (
              <div key={p.name} className="row" style={{ gap: 12, fontSize: 13 }}>
                <span className="astra-avatar" style={{ width: 28, height: 28, flexBasis: 28, fontSize: 10 }}>
                  {p.initials}
                </span>
                <span className="truncate" style={{ flex: 1, color: "var(--ink)" }}>
                  {p.name}
                </span>
                <span className="astra-mono" style={{ fontSize: 12 }}>
                  {p.fees}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="astra-card astra-card--flat">
          <h2 className="astra-title-md">Partner growth</h2>
          <div
            role="img"
            aria-label="Partners onboarded per month"
            style={{
              marginTop: 20,
              height: 150,
              display: "flex",
              alignItems: "flex-end",
              gap: 8,
              borderBottom: "1px solid var(--hairline)",
            }}
          >
            {GROWTH_BARS.map((v, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: "var(--ink)",
                  borderRadius: "3px 3px 0 0",
                  height: `${v * 12}%`,
                }}
              />
            ))}
          </div>
          <p style={{ margin: "12px 0 0", fontSize: 12, color: "var(--muted)" }}>
            Partners onboarded per month since launch. Two applications are waiting on the Partners
            screen.
          </p>
        </div>
      </div>
    </div>
  );
}
