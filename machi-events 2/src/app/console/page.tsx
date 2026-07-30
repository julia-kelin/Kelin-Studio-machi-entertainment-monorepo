"use client";

/** Event dashboard — the console home. */
import Link from "next/link";
import { useState } from "react";
import { ORDERS, chartBars } from "@/lib/data/console";
import { BarChart, PageHead, StatCard, consoleStyles as s } from "@/components/console/Pieces";

export default function EventDashboardPage() {
  const [range, setRange] = useState<"30" | "60" | "90">("30");
  const recent = ORDERS.slice(0, 5);

  return (
    <div style={{ maxWidth: 1100 }}>
      <PageHead
        title="Machi Live: Neon Circus"
        sub={
          <span className="astra-mono" style={{ fontSize: 12, color: "var(--muted)" }}>
            Sat 1 Aug 2026, 20:00 GMT+8 · on sale · sample data
          </span>
        }
      />

      <div
        className="row-wrap"
        style={{
          marginTop: 24,
          padding: "12px 16px",
          border: "1px solid var(--hairline)",
          borderRadius: "var(--radius-lg)",
        }}
      >
        <span style={{ fontSize: 12, color: "var(--muted)" }}>Event page</span>
        <span className="astra-mono truncate" style={{ fontSize: 12, color: "var(--ink)" }}>
          machi.sg/e/neon-circus-second-season
        </span>
        <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
          Copy link
        </button>
        <Link href="/console/preview" className="astra-btn astra-btn--outline astra-btn--sm">
          Share
        </Link>
      </div>

      <div className="grid-4-stat" style={{ marginTop: 24 }}>
        <StatCard label="Tickets sold" progress={82}>
          <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 4 }}>
            <span className="astra-number" style={{ fontSize: "clamp(28px,3.4vw,40px)" }}>
              412
            </span>
            <span className="astra-mono" style={{ fontSize: 16, color: "var(--muted)" }}>
              /500
            </span>
          </div>
        </StatCard>
        <StatCard label="Gross sales" value="36,256" meta="SGD · net of fees SGD 34,806" />
        <StatCard label="Interest">
          <div className="row" style={{ marginTop: 10, gap: 20, alignItems: "flex-start" }}>
            <div>
              <div className="astra-number" style={{ fontSize: 28 }}>
                18,402
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>views</div>
            </div>
            <div>
              <div className="astra-number" style={{ fontSize: 28 }}>
                1,264
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>saves</div>
            </div>
          </div>
        </StatCard>
        <StatCard
          dark
          label="Commission saved"
          value="5,076"
          meta="SGD kept on this event vs an 18% third-party fee (SGD 6,526) against Machi's ~4% all-in (SGD 1,450)."
        />
      </div>

      <div className="astra-card astra-card--flat" style={{ marginTop: 24 }}>
        <div className="row-wrap">
          <h2 className="astra-title-md">Ticket sales trend</h2>
          <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
            Updated 14 minutes ago
          </span>
          <select
            aria-label="Date range"
            className={s.control}
            style={{ marginLeft: "auto", minHeight: 38, fontSize: 13 }}
            value={range}
            onChange={(e) => setRange(e.target.value as "30" | "60" | "90")}
          >
            <option value="30">Last 30 days</option>
            <option value="60">Last 60 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
        <BarChart bars={chartBars(range)} />
        <p style={{ margin: "12px 0 0", fontSize: 12, color: "var(--muted)" }}>
          Teal bars are the last four days — search drove 38% of them.
        </p>
      </div>

      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="astra-card astra-card--flat">
          <h2 className="astra-title-md">Event service agent</h2>
          <div className="row-wrap" style={{ marginTop: 16, gap: 24 }}>
            {[
              ["142", "questions answered"],
              ["3", "escalated"],
              ["98%", "deflected"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="astra-number" style={{ fontSize: 28 }}>
                  {v}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>{l}</div>
              </div>
            ))}
          </div>
          <p style={{ margin: "16px 0 0", fontSize: 13, color: "var(--body)" }}>
            Top question: <span style={{ color: "var(--ink)" }}>&quot;Where&apos;s Zone B?&quot;</span> —
            asked 31 times.
          </p>
          <Link
            href="/console/agent"
            className="astra-btn astra-btn--outline-ink astra-btn--sm"
            style={{ marginTop: 16 }}
          >
            Configure agent
          </Link>
        </div>

        <div className="astra-card astra-card--flat">
          <h2 className="astra-title-md">Recent orders</h2>
          <div className="stack" style={{ marginTop: 16, gap: 12 }}>
            {recent.map((o) => (
              <div key={o.id} className="row" style={{ fontSize: 13, gap: 12 }}>
                <span className="truncate" style={{ flex: 1, color: "var(--ink)" }}>
                  {o.buyer}
                </span>
                <span className="astra-mono hide-below-sm" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {o.method}
                </span>
                <span className="astra-mono" style={{ fontSize: 12 }}>
                  {o.total}
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/console/orders"
            className="astra-btn astra-btn--outline astra-btn--sm"
            style={{ marginTop: 16 }}
          >
            All orders
          </Link>
        </div>
      </div>
    </div>
  );
}
