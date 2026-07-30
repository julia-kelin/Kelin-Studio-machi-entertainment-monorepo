"use client";

import { ORDERS, type Order } from "@/lib/data/console";
import { DataTable, type Column } from "@/components/console/DataTable";
import { PageHead, Pill, consoleStyles as s } from "@/components/console/Pieces";

export default function OrdersPage() {
  const columns: Column<Order>[] = [
    {
      key: "id",
      label: "Order",
      width: "130px",
      render: (o) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          {o.id}
        </span>
      ),
    },
    {
      key: "buyer",
      label: "Buyer",
      width: "minmax(0,1fr)",
      primary: true,
      render: (o) => <span className="truncate">{o.buyer}</span>,
    },
    {
      key: "event",
      label: "Event",
      width: "minmax(0,1fr)",
      render: (o) => (
        <span className="truncate" style={{ color: "var(--body)" }}>
          {o.event}
        </span>
      ),
    },
    {
      key: "qty",
      label: "Tickets",
      width: "110px",
      render: (o) => (
        <span className="astra-mono" style={{ fontSize: 12, color: "var(--body)" }}>
          {o.qty}
        </span>
      ),
    },
    {
      key: "total",
      label: "Total",
      width: "110px",
      trailing: true,
      render: (o) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          {o.total}
        </span>
      ),
    },
    {
      key: "method",
      label: "Method",
      width: "120px",
      render: (o) => <span style={{ fontSize: 12, color: "var(--body)" }}>{o.method}</span>,
    },
    {
      key: "status",
      label: "Status",
      width: "110px",
      trailing: true,
      render: (o) => (
        <Pill tone={o.status === "Refunded" ? "strong" : o.status === "Pending" ? "faded" : "soft"}>
          {o.status}
        </Pill>
      ),
    },
    {
      key: "date",
      label: "Date",
      width: "100px",
      render: (o) => (
        <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          {o.date}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHead
        title="Orders"
        sub={`${ORDERS.length} orders · 4 refunds · 61% paid by WeChat Pay or Alipay. Refunds settle back to the original payment method, including WeChat Pay and Alipay.`}
      />
      <div className={s.filterRow}>
        <input
          className="astra-input"
          placeholder="Search orders, buyers or emails"
          style={{ width: 300, maxWidth: "100%", minHeight: 42, borderRadius: "var(--radius-pill)" }}
        />
        <select aria-label="Search by" className={s.control} style={{ fontSize: 13 }}>
          <option>Search by order #</option>
          <option>Buyer name</option>
          <option>Email</option>
        </select>
        <select aria-label="Date range" className={s.control} style={{ fontSize: 13 }}>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>All time</option>
        </select>
        <button type="button" className="astra-btn astra-btn--outline astra-btn--sm spacer">
          Export CSV
        </button>
      </div>
      <div style={{ marginTop: 20 }}>
        <DataTable columns={columns} rows={ORDERS} rowKey={(o) => o.id} caption="Orders" />
      </div>
    </div>
  );
}
