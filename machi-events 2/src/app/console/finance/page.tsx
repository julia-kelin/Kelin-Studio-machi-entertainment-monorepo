"use client";

import { PAYOUTS } from "@/lib/data/console";
import { DataTable, type Column } from "@/components/console/DataTable";
import { PageHead, Pill } from "@/components/console/Pieces";

type Payout = (typeof PAYOUTS)[number];

export default function FinancePage() {
  const columns: Column<Payout>[] = [
    {
      key: "date",
      label: "Payout",
      width: "140px",
      primary: true,
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 13 }}>
          {p.date}
        </span>
      ),
    },
    {
      key: "events",
      label: "Events",
      width: "minmax(0,1fr)",
      render: (p) => <span style={{ color: "var(--body)" }}>{p.events}</span>,
    },
    {
      key: "gross",
      label: "Gross",
      width: "140px",
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          {p.gross}
        </span>
      ),
    },
    {
      key: "net",
      label: "Net to you",
      width: "140px",
      trailing: true,
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 12, color: "var(--ink)" }}>
          {p.net}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      width: "120px",
      trailing: true,
      render: (p) => <Pill tone={p.status === "Scheduled" ? "faded" : "soft"}>{p.status}</Pill>,
    },
  ];

  return (
    <div style={{ maxWidth: 1000 }}>
      <PageHead title="Finance" />
      <div className="astra-tabs" style={{ marginTop: 20 }}>
        <button type="button" className="astra-tab is-active">
          Payouts
        </button>
        <button type="button" className="astra-tab">
          Charges &amp; fees
        </button>
        <button type="button" className="astra-tab">
          Invoices
        </button>
        <button type="button" className="astra-tab">
          Settings
        </button>
      </div>

      <div
        style={{
          marginTop: 24,
          display: "grid",
          gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr)",
          gap: "var(--space-lg)",
        }}
        className="fin-grid"
      >
        <div className="astra-card astra-card--flat" style={{ border: "2px solid var(--ink)" }}>
          <div className="row">
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--semantic-up)" }} />
            <span className="astra-title-md">Stripe account connected</span>
          </div>
          <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--body)" }}>
            Ticket funds settle from Stripe directly into Esplanade Presents&apos; own account —{" "}
            <span style={{ color: "var(--ink)" }}>Machi never holds your float</span>. Machi&apos;s
            ~5% platform fee is deducted at the point of sale, and appears on your monthly invoice.
          </p>
          <div className="row-wrap" style={{ marginTop: 16, gap: 24 }}>
            <div>
              <div className="astra-number" style={{ fontSize: 20 }}>
                acct_1PxQ…7f2
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>Stripe account</div>
            </div>
            <div>
              <div className="astra-number" style={{ fontSize: 20 }}>
                SGD
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>Settlement currency</div>
            </div>
          </div>
          <div className="row-wrap" style={{ marginTop: 16, gap: 8 }}>
            {["Cards", "WeChat Pay", "Alipay", "Apple Pay", "Google Pay"].map((x) => (
              <span key={x} className="astra-badge">
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className="astra-card astra-card--flat">
          <div className="astra-caption-strong" style={{ color: "var(--muted)" }}>
            Next payout
          </div>
          <div className="astra-number" style={{ fontSize: "clamp(28px,3.4vw,36px)", marginTop: 10 }}>
            28,940
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>
            SGD · arrives 31/07/2026 · rolling 2-day schedule
          </div>
          <div
            style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: "1px solid var(--hairline-soft)",
              fontSize: 13,
              color: "var(--body)",
            }}
          >
            Platform fee this cycle:{" "}
            <span className="astra-mono" style={{ color: "var(--ink)" }}>
              SGD 1,447
            </span>{" "}
            (5%)
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <DataTable columns={columns} rows={PAYOUTS} rowKey={(p) => p.date} caption="Payouts" />
      </div>

      <style jsx>{`
        @media (max-width: 860px) {
          .fin-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
