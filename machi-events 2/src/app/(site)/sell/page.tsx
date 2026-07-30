import Link from "next/link";
import s from "./sell.module.css";

const STEPS = [
  {
    n: 1,
    title: "Describe the show",
    body: "One sentence in, a full event page out — copy, schedule, FAQ, tiers and SEO. Edit anything, regenerate anything.",
  },
  {
    n: 2,
    title: "Connect Stripe",
    body: "Your account, your methods — cards, WeChat Pay, Alipay, wallets. Funds land with you, not with Machi.",
  },
  {
    n: 3,
    title: "Sell to the network",
    body: "Your event appears in Machi search alongside Machi Originals, and every fan who buys becomes a contact you keep.",
  },
];

const STATS = [
  ["~5%", "Machi platform fee on partner sales"],
  ["12 sec", "Typical time to draft a full event page"],
  ["98%", "Fan questions deflected by the event agent"],
  ["0", "Days Machi holds your float — Stripe pays you direct"],
];

export const metadata = { title: "Sell with Machi" };

export default function SellPage() {
  return (
    <section aria-label="Sell with Machi">
      <div style={{ background: "var(--surface-dark)", color: "#fff", padding: "var(--rhythm) 0" }}>
        <div className="container">
          <div className={s.heroGrid}>
            <div>
              <span className="astra-overline-dark">For organisers</span>
              <h1 className="m-disp astra-display-xl" style={{ color: "#fff", marginTop: 20 }}>
                You built the show.
                <br />
                Own the storefront.
              </h1>
              <p
                style={{
                  margin: "24px 0 0",
                  maxWidth: 520,
                  fontSize: "clamp(15px,1.6vw,17px)",
                  lineHeight: 1.55,
                  color: "var(--on-dark-soft)",
                }}
              >
                Publish on Machi in minutes, connect your own Stripe account, and keep the audience
                relationship. Machi charges about 5%. The marketplaces charge 15–25%.
              </p>
              <div className="row-wrap" style={{ marginTop: 32 }}>
                <Link href="/apply" className="astra-btn astra-btn--primary astra-btn--lg">
                  Apply to the network
                </Link>
                <Link href="/pricing" className="astra-btn astra-btn--outline-on-dark astra-btn--lg">
                  See the earnings maths
                </Link>
              </div>
            </div>
            <div className="astra-card astra-card--dark" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {STATS.map(([v, l]) => (
                <div key={l}>
                  <div className="astra-stat-value" style={{ color: "#fff", fontSize: 36 }}>
                    {v}
                  </div>
                  <div className="astra-stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: "var(--rhythm) var(--gutter)" }}>
        <div className="grid-3">
          {STEPS.map((st) => (
            <div key={st.n} className="astra-card">
              <div className="astra-step-num">{st.n}</div>
              <h2 className="astra-title-md" style={{ marginTop: 16 }}>
                {st.title}
              </h2>
              <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--body)" }}>
                {st.body}
              </p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, paddingTop: 48, borderTop: "1px solid var(--hairline)" }}>
          <div className="astra-caption-strong" style={{ color: "var(--muted)", marginBottom: 24 }}>
            Already selling on Machi
          </div>
          <div className="astra-logo-cloud">
            {[
              "Esplanade Presents",
              "Kaki Comedy Club",
              "Island Sound Co.",
              "Riverside Collective",
              "Bayfront Events",
            ].map((n) => (
              <span key={n} className="astra-logo-item">
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
