"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PARTNERS, type Partner } from "@/lib/data/partners";
import { DataTable, type Column } from "@/components/console/DataTable";
import { PageHead, Pill } from "@/components/console/Pieces";

export default function AdminPartnersPage() {
  const router = useRouter();
  const [approved, setApproved] = useState<Record<string, boolean>>({});

  const isPending = (p: Partner) => p.status === "Pending" && !approved[p.id];

  const columns: Column<Partner>[] = [
    {
      key: "name",
      label: "Partner",
      width: "minmax(0,1.4fr)",
      primary: true,
      render: (p) => (
        <div className="row" style={{ gap: 10, minWidth: 0 }}>
          <span className="astra-avatar" style={{ width: 28, height: 28, flexBasis: 28, fontSize: 10 }}>
            {p.initials}
          </span>
          <button
            type="button"
            onClick={() => router.push(`/organiser/${p.id}`)}
            className="truncate astra-linklike"
            style={{
              border: "none",
              background: "transparent",
              padding: 0,
              textAlign: "left",
              fontWeight: 600,
              fontSize: 14,
              color: "var(--ink)",
              cursor: "pointer",
            }}
          >
            {p.name}
          </button>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      width: "110px",
      trailing: true,
      render: (p) => (
        <Pill
          tone={
            approved[p.id] || p.status === "Active"
              ? "soft"
              : p.status === "Pending"
                ? "brand"
                : "strong"
          }
        >
          {approved[p.id] ? "Active" : p.status}
        </Pill>
      ),
    },
    {
      key: "events",
      label: "Events",
      width: "80px",
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          {p.events}
        </span>
      ),
    },
    {
      key: "gmv",
      label: "GMV",
      width: "130px",
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          SGD {(40 + p.events * 3).toLocaleString("en-SG")},000
        </span>
      ),
    },
    {
      key: "fees",
      label: "Fees earned",
      width: "120px",
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 12 }}>
          SGD {(2 + p.events).toLocaleString("en-SG")},400
        </span>
      ),
    },
    {
      key: "payout",
      label: "Payouts",
      width: "110px",
      render: (p) => (
        <span style={{ fontSize: 12, color: "var(--body)" }}>
          {p.status === "Suspended" ? "On hold" : "Healthy"}
        </span>
      ),
    },
    {
      key: "joined",
      label: "Joined",
      width: "110px",
      render: (p) => (
        <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          {p.status === "Pending" ? "24/07/2026" : "12/03/2026"}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      width: "170px",
      render: (p) =>
        isPending(p) ? (
          <div className="row" style={{ gap: 8 }}>
            <button
              type="button"
              className="astra-btn astra-btn--primary astra-btn--sm"
              onClick={() => setApproved((a) => ({ ...a, [p.id]: true }))}
            >
              Approve
            </button>
            <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
              Reject
            </button>
          </div>
        ) : (
          <select
            aria-label={`Fee override for ${p.name}`}
            style={{
              minHeight: 34,
              border: "1px solid var(--hairline)",
              borderRadius: "var(--radius-pill)",
              background: "var(--canvas)",
              fontSize: 12,
              padding: "0 8px",
              color: "var(--ink)",
            }}
          >
            <option>Fee 5%</option>
            <option>Fee 4%</option>
            <option>Fee 3.5%</option>
          </select>
        ),
    },
  ];

  return (
    <div>
      <PageHead
        overline="Machi admin"
        title="Partners"
        sub="8 organisers on the network. Approve an application and their events go live under their own name."
      />
      <div style={{ marginTop: 24 }}>
        <DataTable columns={columns} rows={PARTNERS} rowKey={(p) => p.id} caption="Partners" />
      </div>
    </div>
  );
}
