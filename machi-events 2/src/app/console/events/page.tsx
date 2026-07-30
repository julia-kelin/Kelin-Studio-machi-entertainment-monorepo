"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CREATOR_EVENTS } from "@/lib/data/console";
import { DataTable, type Column } from "@/components/console/DataTable";
import { PageHead, consoleStyles as s } from "@/components/console/Pieces";

type Row = (typeof CREATOR_EVENTS)[number];

export default function CreatorEventsPage() {
  const router = useRouter();

  const columns: Column<Row>[] = [
    {
      key: "event",
      label: "Event",
      width: "minmax(0,2fr)",
      primary: true,
      render: (e) => (
        <div style={{ minWidth: 0 }}>
          <button
            type="button"
            onClick={() => router.push("/console")}
            className="astra-linklike"
            style={{
              border: "none",
              background: "transparent",
              padding: 0,
              textAlign: "left",
              fontWeight: 600,
              fontSize: 15,
              color: "var(--ink)",
              cursor: "pointer",
            }}
          >
            {e.name}
          </button>
          <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
            {e.when} · {e.status}
          </div>
        </div>
      ),
    },
    {
      key: "sold",
      label: "Sold",
      width: "160px",
      render: (e) => (
        <div>
          <div className="astra-mono" style={{ fontSize: 13 }}>
            {e.sold}
          </div>
          <div className={s.progress} style={{ marginTop: 6, height: 3 }}>
            <div className={s.progressFill} style={{ width: e.pct, height: 3 }} />
          </div>
        </div>
      ),
    },
    {
      key: "gross",
      label: "Gross",
      width: "140px",
      trailing: true,
      render: (e) => (
        <span className="astra-mono" style={{ fontSize: 13 }}>
          {e.gross}
        </span>
      ),
    },
    {
      key: "actions",
      label: "",
      width: "60px",
      hideOnCard: true,
      render: () => (
        <button
          type="button"
          aria-label="Row actions"
          style={{
            width: 32,
            height: 32,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            color: "var(--muted)",
          }}
        >
          ⋯
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHead
        title="Events"
        sub="5 events · 780 tickets sold this month · sample data"
        action={
          <Link href="/console/events/new" className="astra-btn astra-btn--primary">
            Create event
          </Link>
        }
      />

      <div className={s.filterRow}>
        <input
          className="astra-input"
          placeholder="Search your events"
          style={{ width: 256, maxWidth: "100%", minHeight: 42, borderRadius: "var(--radius-pill)" }}
        />
        <select aria-label="Status filter" className={s.control}>
          <option>All events</option>
          <option>On sale</option>
          <option>Draft</option>
          <option>Past</option>
        </select>
        <div className="astra-tabs spacer">
          <button type="button" className="astra-tab is-active">
            List
          </button>
          <button type="button" className="astra-tab">
            Calendar
          </button>
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <DataTable columns={columns} rows={CREATOR_EVENTS} rowKey={(e) => e.name} caption="Your events" />
      </div>
      <p style={{ margin: "16px 0 0", fontSize: 13 }}>
        <Link href="/console/reporting">CSV export</Link>
      </p>
    </div>
  );
}
