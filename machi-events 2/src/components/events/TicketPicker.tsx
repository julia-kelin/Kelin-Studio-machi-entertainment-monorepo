"use client";

/**
 * Ticket picker. Desktop: two-pane dialog (tiers + order summary rail).
 * Mobile: bottom sheet where the summary rail collapses into a total strip
 * above the footer, so the tier steppers keep the full width.
 */
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import type { EventDetail } from "@/lib/data/details";
import { feesFor, money } from "@/lib/format";
import { useApp } from "@/lib/state/AppProvider";
import { Overlay } from "@/components/ui/Overlay";
import { Info, Minus, Plus } from "@/components/ui/Icons";
import s from "./Ticketing.module.css";

export function TicketPicker({
  open,
  onClose,
  detail,
}: {
  open: boolean;
  onClose: () => void;
  detail: EventDetail;
}) {
  const router = useRouter();
  const { currency, order, setQty } = useApp();
  const ev = detail.ev;
  const sel = useMemo(() => (order.eventId === ev.id ? order.sel : {}), [ev.id, order]);

  const lines = useMemo(
    () =>
      detail.tiers
        .map((t) => ({ ...t, qty: sel[t.id] ?? 0 }))
        .filter((t) => t.qty > 0),
    [detail.tiers, sel]
  );
  const subtotal = lines.reduce((n, t) => n + t.qty * t.price, 0);
  const fees = feesFor(subtotal);
  const count = lines.reduce((n, t) => n + t.qty, 0);
  const m = (n: number) => money(n, currency);

  const summaryLines = (
    <>
      {lines.length === 0 ? (
        <p style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
          No tickets selected yet. Choose a tier and the summary fills in here.
        </p>
      ) : (
        <>
          <div className="stack" style={{ gap: 10 }}>
            {lines.map((t) => (
              <div key={t.id} className={s.line}>
                <span>
                  {t.qty} × {t.name}
                </span>
                <span>{m(t.qty * t.price)}</span>
              </div>
            ))}
          </div>
          <hr className="hairline" />
          <div className={s.line}>
            <span>Subtotal</span>
            <span>{m(subtotal)}</span>
          </div>
          <div className={s.line}>
            <span>
              Fees{" "}
              <abbr
                title="Stripe Singapore: 3.4% + S$0.50 per transaction"
                style={{ display: "inline-flex", textDecoration: "none", cursor: "help" }}
              >
                <Info size={14} weight="bold" aria-label="Fee information" />
              </abbr>
            </span>
            <span>{m(fees)}</span>
          </div>
          <div className={s.line}>
            <span>Delivery</span>
            <span>{count} × eTicket</span>
          </div>
          <hr className="hairline" />
          <div className={s.totalRow}>
            <span className="astra-title-sm">Total</span>
            <span className="astra-number" style={{ fontSize: 26 }}>
              {m(subtotal + fees)}
            </span>
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Price includes GST</span>
        </>
      )}
    </>
  );

  return (
    <Overlay
      open={open}
      onClose={onClose}
      label="Select tickets"
      size="lg"
      bare
      footer={
        <>
          <button type="button" className="astra-btn astra-btn--soft" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="astra-btn astra-btn--primary"
            disabled={lines.length === 0}
            onClick={() => {
              onClose();
              router.push("/checkout");
            }}
          >
            Check out
          </button>
        </>
      }
    >
      <div className={s.picker}>
        <div className={s.tierPane}>
          <div className={s.tierHead}>
            <span className="astra-title-sm">{ev.title}</span>
            <span className="astra-mono" style={{ fontSize: 12, color: "var(--muted)" }}>
              {detail.dateFull}
            </span>
          </div>
          <div className={s.tierList}>
            {detail.tiers.map((t) => {
              const qty = sel[t.id] ?? 0;
              const soldOut = t.left === 0;
              return (
                <div key={t.id} className={s.tier}>
                  <div className={s.tierTop}>
                    <div style={{ minWidth: 0 }}>
                      <div className="astra-title-sm">{t.name}</div>
                      <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>
                        {t.note}
                      </div>
                    </div>
                    <div className={s.stepper}>
                      <button
                        type="button"
                        className={s.stepBtn}
                        aria-label={`Remove one ${t.name}`}
                        disabled={qty === 0}
                        onClick={() => setQty(ev.id, t.id, qty - 1)}
                      >
                        <Minus size={14} weight="bold" />
                      </button>
                      <span className={s.qty} aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        className={s.stepBtn}
                        aria-label={`Add one ${t.name}`}
                        disabled={soldOut || qty >= t.left}
                        onClick={() => setQty(ev.id, t.id, qty + 1)}
                      >
                        <Plus size={14} weight="bold" />
                      </button>
                    </div>
                  </div>
                  <div className={s.tierMeta}>
                    <span className="astra-number" style={{ fontSize: 15 }}>
                      {money(t.price, currency)}
                    </span>
                    <span>+ 3.4% + S$0.50 fee</span>
                    <span className="hide-below-sm">Sales end 1 Aug, 19:00</span>
                    <span className={s.leftPill}>
                      {soldOut ? "Sold out" : `${t.left} remaining`}
                    </span>
                  </div>
                </div>
              );
            })}
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "var(--muted-soft)" }}>
              Powered by Machi · prices in {currency} · GMT+8
            </p>
          </div>
        </div>

        <div className={s.summaryRail}>
          <div className={s.summaryPoster}>
            <div aria-hidden="true" className={s.summaryPosterImg} style={{ backgroundImage: `url(${ev.img})` }} />
            <span className={s.summaryPosterTitle}>{ev.short}</span>
          </div>
          <div className={s.summaryBody}>
            <div className="astra-caption-strong">Order summary</div>
            {summaryLines}
          </div>
        </div>
      </div>

      {/* Phone-only running total */}
      <div className={s.mobileTotal}>
        <div className={s.totalRow}>
          <span className="astra-title-sm">
            Total{count ? ` · ${count} ticket${count > 1 ? "s" : ""}` : ""}
          </span>
          <span className="astra-number" style={{ fontSize: 20 }}>
            {m(subtotal + fees)}
          </span>
        </div>
        <span style={{ fontSize: 11, color: "var(--muted)" }}>
          Includes GST and Stripe fees
        </span>
      </div>
    </Overlay>
  );
}
