"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Overlay } from "@/components/ui/Overlay";
import { ChevronRight } from "@/components/ui/Icons";

type TicketType = "paid" | "free" | "donation";

const TYPES: { id: TicketType; glyph: string; name: string; desc: string }[] = [
  { id: "paid", glyph: "S$", name: "Paid", desc: "Set a price per tier. Fees shown to the buyer at checkout." },
  { id: "free", glyph: "0", name: "Free", desc: "Registration only. No payment step for the fan." },
  { id: "donation", glyph: "≥0", name: "Donation", desc: "Buyer chooses the amount, with a suggested minimum." },
];

export default function TicketsPage() {
  const router = useRouter();
  const [drawer, setDrawer] = useState<TicketType | null>(null);
  const [adv, setAdv] = useState(false);

  const label =
    drawer === "paid" ? "Paid ticket" : drawer === "free" ? "Free ticket" : "Donation";

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <h1 className="m-disp astra-display-sm">Tickets</h1>
      <p style={{ margin: "8px 0 24px", fontSize: 14, color: "var(--body)" }}>
        Neon Circus — Second Season · draft
      </p>

      <div className="stack" style={{ gap: 12 }}>
        {TYPES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setDrawer(t.id)}
            className="astra-card astra-card--flat astra-card--hover"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: "var(--canvas)",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                flex: "0 0 56px",
                borderRadius: "var(--radius-md)",
                background: "var(--surface-strong)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: 12,
              }}
            >
              {t.glyph}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="astra-title-sm" style={{ display: "block" }}>
                {t.name}
              </span>
              <span style={{ fontSize: 13, color: "var(--body)" }}>{t.desc}</span>
            </span>
            <ChevronRight size={16} style={{ color: "var(--muted-soft)" }} />
          </button>
        ))}
      </div>

      <div className="row-wrap" style={{ marginTop: 32, justifyContent: "flex-end" }}>
        <button
          type="button"
          className="astra-btn astra-btn--primary astra-btn--stack"
          onClick={() => router.push("/console/events/publish")}
        >
          Continue to publish
        </button>
      </div>

      <Overlay
        open={drawer !== null}
        onClose={() => setDrawer(null)}
        label="Ticket settings"
        title={label}
        variant="drawer"
        footer={
          <>
            <button type="button" className="astra-btn astra-btn--outline" onClick={() => setDrawer(null)}>
              Cancel
            </button>
            <button type="button" className="astra-btn astra-btn--primary" onClick={() => setDrawer(null)}>
              Save
            </button>
          </>
        }
      >
        <div className="stack" style={{ gap: 16 }}>
          <label className="astra-field">
            <span className="row" style={{ justifyContent: "space-between" }}>
              Name *
              <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted-soft)" }}>
                17 / 50
              </span>
            </span>
            <input className="astra-input" defaultValue="Zone B · Water tank" />
          </label>
          <label className="astra-field">
            Available quantity *
            <input className="astra-input" defaultValue="120" inputMode="numeric" />
          </label>

          {drawer === "paid" && (
            <label className="astra-field">
              Price *
              <span style={{ position: "relative", display: "block" }}>
                <span
                  className="astra-mono"
                  style={{ position: "absolute", left: 14, top: 15, fontSize: 13, color: "var(--muted)" }}
                >
                  SGD$
                </span>
                <input className="astra-input" defaultValue="68.00" style={{ paddingLeft: 58 }} inputMode="decimal" />
              </span>
            </label>
          )}
          {drawer === "free" && (
            <div
              style={{
                padding: 14,
                border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-md)",
                fontSize: 13,
                color: "var(--body)",
              }}
            >
              Free tickets skip the payment step. Fans still receive an eTicket and can be checked in
              at the door.
            </div>
          )}
          {drawer === "donation" && (
            <label className="astra-field">
              Suggested minimum
              <span style={{ position: "relative", display: "block" }}>
                <span
                  className="astra-mono"
                  style={{ position: "absolute", left: 14, top: 15, fontSize: 13, color: "var(--muted)" }}
                >
                  SGD$
                </span>
                <input className="astra-input" defaultValue="10.00" style={{ paddingLeft: 58 }} inputMode="decimal" />
              </span>
            </label>
          )}

          <div className="grid-2" style={{ gap: 12 }}>
            <label className="astra-field">
              Sales start
              <input className="astra-input" defaultValue="26/07/2026" />
            </label>
            <label className="astra-field">
              Time
              <input className="astra-input" defaultValue="10:00" />
            </label>
            <label className="astra-field">
              Sales end
              <input className="astra-input" defaultValue="01/08/2026" />
            </label>
            <label className="astra-field">
              Time
              <input className="astra-input" defaultValue="19:00" />
            </label>
          </div>

          <button
            type="button"
            className="astra-btn astra-btn--outline"
            aria-expanded={adv}
            onClick={() => setAdv((v) => !v)}
          >
            Advanced settings
          </button>

          {adv && (
            <div
              className="stack"
              style={{
                gap: 14,
                padding: 16,
                border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <label className="astra-field">
                Visibility
                <select className="astra-input">
                  <option>Visible</option>
                  <option>Hidden</option>
                  <option>Hidden when not on sale</option>
                  <option>Custom schedule</option>
                </select>
              </label>
              <div className="grid-2" style={{ gap: 12 }}>
                <label className="astra-field">
                  Min per order
                  <input className="astra-input" defaultValue="1" inputMode="numeric" />
                </label>
                <label className="astra-field">
                  Max per order
                  <input className="astra-input" defaultValue="6" inputMode="numeric" />
                </label>
              </div>
              <label className="astra-field">
                Sales channel
                <select className="astra-input">
                  <option>Everywhere</option>
                  <option>Online only</option>
                  <option>At the door only</option>
                </select>
              </label>
              <label className="astra-checkline">
                <input type="checkbox" defaultChecked />
                eTicket
              </label>
              <label className="astra-checkline">
                <input type="checkbox" />
                Will call
              </label>
              <label className="astra-checkline" style={{ justifyContent: "space-between", alignItems: "center" }}>
                Restrict check-in time
                <input className="astra-switch" type="checkbox" />
              </label>
              <label className="astra-checkline" style={{ justifyContent: "space-between", alignItems: "center" }}>
                Email me when this tier sells out
                <input className="astra-switch" type="checkbox" defaultChecked />
              </label>
            </div>
          )}
        </div>
      </Overlay>
    </div>
  );
}
