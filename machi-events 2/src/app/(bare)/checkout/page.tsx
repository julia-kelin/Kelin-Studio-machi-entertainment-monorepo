"use client";

/**
 * Checkout. Focused flow — no site nav. Desktop keeps the order summary in a
 * sticky rail; below 1024 the summary moves above the form and the pay action
 * becomes a fixed bottom bar so the primary action is always one thumb away.
 */
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { detailFor } from "@/lib/data/details";
import { feesFor, money } from "@/lib/format";
import { useApp, type PayMethod } from "@/lib/state/AppProvider";
import { ChevronLeft, Lock } from "@/components/ui/Icons";
import s from "./checkout.module.css";

const START_SECONDS = 1192;

function QrCode({ size = 120 }: { size?: number }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-label="Payment QR code">
      <rect width="60" height="60" fill="#fff" />
      <g fill="#0A0B0D">
        <rect x="4" y="4" width="14" height="14" />
        <rect x="8" y="8" width="6" height="6" fill="#fff" />
        <rect x="42" y="4" width="14" height="14" />
        <rect x="46" y="8" width="6" height="6" fill="#fff" />
        <rect x="4" y="42" width="14" height="14" />
        <rect x="8" y="46" width="6" height="6" fill="#fff" />
        <rect x="24" y="6" width="4" height="4" />
        <rect x="32" y="12" width="4" height="4" />
        <rect x="24" y="20" width="4" height="4" />
        <rect x="38" y="24" width="4" height="4" />
        <rect x="30" y="30" width="4" height="4" />
        <rect x="46" y="30" width="4" height="4" />
        <rect x="22" y="38" width="4" height="4" />
        <rect x="34" y="42" width="4" height="4" />
        <rect x="44" y="46" width="4" height="4" />
        <rect x="26" y="50" width="4" height="4" />
        <rect x="52" y="22" width="4" height="4" />
        <rect x="14" y="26" width="4" height="4" />
      </g>
    </svg>
  );
}

const TILES: { id: PayMethod; name: string; sub: string }[] = [
  { id: "card", name: "Card", sub: "Visa · Mastercard · Amex" },
  { id: "wechat", name: "WeChat Pay", sub: "微信支付 · QR" },
  { id: "alipay", name: "Alipay", sub: "支付宝 · QR" },
  { id: "wallet", name: "Apple / Google Pay", sub: "One-tap wallet" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { currency, order, pay, setPay } = useApp();
  const detail = detailFor(order.eventId);
  const ev = detail.ev;

  const [left, setLeft] = useState(START_SECONDS);
  const [qrPhase, setQrPhase] = useState<"idle" | "waiting" | "done">("idle");

  useEffect(() => {
    const t = window.setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
    return () => window.clearInterval(t);
  }, []);

  const lines = useMemo(
    () =>
      detail.tiers
        .map((t) => ({ ...t, qty: order.sel[t.id] ?? 0 }))
        .filter((t) => t.qty > 0),
    [detail.tiers, order.sel]
  );
  // A direct visit to /checkout with nothing chosen still has to render, so
  // fall back to the tier the prototype pre-selects.
  const effective = lines.length
    ? lines
    : [{ ...detail.tiers[Math.min(1, detail.tiers.length - 1)], qty: 2 }];

  const subtotal = effective.reduce((n, t) => n + t.qty * t.price, 0);
  const fees = feesFor(subtotal);
  const count = effective.reduce((n, t) => n + t.qty, 0);
  const m = (n: number) => money(n, currency);
  const total = m(subtotal + fees);

  const isQr = pay === "wechat" || pay === "alipay";
  const qrBrand = pay === "alipay" ? "Alipay" : "WeChat Pay";

  const payNow = () => {
    if (isQr) {
      setQrPhase("waiting");
      window.setTimeout(() => {
        setQrPhase("done");
        window.setTimeout(() => router.push("/checkout/confirmation"), 700);
      }, 2500);
    } else {
      router.push("/checkout/confirmation");
    }
  };

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");

  const summaryLines = (
    <>
      {effective.map((t) => (
        <div key={t.id} className={s.line}>
          <span>
            {t.qty} × {t.name}
          </span>
          <span>{m(t.qty * t.price)}</span>
        </div>
      ))}
      <hr className="hairline" />
      <div className={s.line}>
        <span>Subtotal</span>
        <span>{m(subtotal)}</span>
      </div>
      <div className={s.line}>
        <span>Fees</span>
        <span>{m(fees)}</span>
      </div>
      <div className={s.line}>
        <span>Delivery</span>
        <span>{count} × eTicket</span>
      </div>
      <hr className="hairline" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span className="astra-title-sm">Total</span>
        <span className="astra-number" style={{ fontSize: 26 }}>
          {total}
        </span>
      </div>
    </>
  );

  return (
    <section className={s.page} aria-label="Checkout">
      <div className={s.bar}>
        <div className={s.barInner}>
          <button
            type="button"
            className={s.back}
            aria-label="Back to event"
            onClick={() => router.push(`/events/${ev.id}`)}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="astra-title-md">Checkout</span>
          <span className={s.timer}>
            Time left {mm}:{ss}
          </span>
        </div>
      </div>

      <div className={s.layout}>
        <div className="stack" style={{ gap: 24 }}>
          <div className={[s.card, s.evStrip].join(" ")}>
            <div className={s.evThumb}>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(${ev.img})`,
                  backgroundSize: "cover",
                  opacity: 0.45,
                }}
              />
              <span style={{ position: "relative" }}>{ev.orgInitials}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="astra-title-sm">{ev.title}</div>
              <div className="astra-mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                {detail.dateFull}
              </div>
            </div>
            <span className="astra-number" style={{ fontSize: 18 }}>
              {total}
            </span>
          </div>

          {/* Billing */}
          <div className={s.card}>
            <div className="row-wrap" style={{ justifyContent: "space-between" }}>
              <h2 className="astra-title-md">Billing information</h2>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>* Required</span>
            </div>
            <p style={{ margin: "8px 0 20px", fontSize: 13, color: "var(--body)" }}>
              <button
                type="button"
                className="astra-btn astra-btn--text"
                onClick={() => router.push("/signin")}
              >
                Log in
              </button>{" "}
              for a faster experience — Machi keeps your details and your ticket history.
            </p>
            <div className={s.grid2}>
              <label className="astra-field">
                First name *
                <input className="astra-input" defaultValue="Wei Ling" autoComplete="given-name" />
              </label>
              <label className="astra-field">
                Surname *
                <input className="astra-input" defaultValue="Tan" autoComplete="family-name" />
              </label>
              <label className="astra-field">
                Email *
                <input
                  className="astra-input"
                  type="email"
                  inputMode="email"
                  defaultValue="weiling.tan@gmail.com"
                  autoComplete="email"
                />
              </label>
              <label className="astra-field">
                Confirm email *
                <input
                  className="astra-input"
                  type="email"
                  inputMode="email"
                  defaultValue="weiling.tan@gmail.com"
                />
              </label>
            </div>
            <div className="stack" style={{ marginTop: 20, gap: 8 }}>
              <label className="astra-checkline">
                <input type="checkbox" defaultChecked />
                Keep me updated on more events from {ev.org}
              </label>
              <label className="astra-checkline">
                <input type="checkbox" />
                Send me Machi&apos;s weekly what&apos;s-on for Singapore
              </label>
            </div>
          </div>

          {/* Payment */}
          <div className={s.card}>
            <h2 className="astra-title-md">Pay with</h2>
            <p style={{ margin: "8px 0 20px", fontSize: 13, color: "var(--body)" }}>
              WeChat Pay and Alipay settle in SGD at the interbank rate. No card required.
            </p>
            <div className={s.payTiles}>
              {TILES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={[s.tile, pay === t.id ? s.tileOn : ""].join(" ")}
                  aria-pressed={pay === t.id}
                  onClick={() => {
                    setPay(t.id);
                    setQrPhase("idle");
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</span>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>{t.sub}</span>
                </button>
              ))}
            </div>

            {pay === "card" && (
              <div className="stack" style={{ marginTop: 20, gap: 16 }}>
                <label className="astra-field">
                  Card number *
                  <span style={{ position: "relative", display: "block" }}>
                    <input
                      className="astra-input"
                      defaultValue="4242 4242 4242 4242"
                      inputMode="numeric"
                      autoComplete="cc-number"
                    />
                    <span
                      className="astra-mono"
                      style={{ position: "absolute", right: 14, top: 15, fontSize: 11, color: "var(--muted)" }}
                    >
                      VISA
                    </span>
                  </span>
                </label>
                <div className={s.grid3}>
                  <label className="astra-field">
                    Expiry *
                    <input className="astra-input" defaultValue="09/29" inputMode="numeric" />
                  </label>
                  <label className="astra-field">
                    CVC *
                    <input className="astra-input" defaultValue="123" inputMode="numeric" />
                  </label>
                  <label className="astra-field">
                    Postal code *
                    <input className="astra-input" defaultValue="018956" inputMode="numeric" />
                  </label>
                </div>
              </div>
            )}

            {isQr && (
              <div className={s.qrBox}>
                <div className={s.qrPlate}>
                  <QrCode />
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div className="astra-title-sm">Scan to pay with {qrBrand}</div>
                  <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--body)" }}>
                    {pay === "alipay" ? "请使用支付宝扫码付款" : "请使用微信扫一扫完成支付"} · Open
                    the app, scan this code, and confirm the amount {total}.
                  </p>
                  {qrPhase === "waiting" && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="row astra-mono"
                      style={{ marginTop: 14, fontSize: 12, color: "var(--body)" }}
                    >
                      <span className={s.qrDot} />
                      Waiting for confirmation from {qrBrand}…
                    </div>
                  )}
                  {qrPhase === "done" && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="astra-mono"
                      style={{ marginTop: 14, fontSize: 12, color: "var(--semantic-up)" }}
                    >
                      Payment confirmed · issuing your eTickets
                    </div>
                  )}
                </div>
              </div>
            )}

            {pay === "wallet" && (
              <div
                style={{
                  marginTop: 20,
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-lg)",
                }}
              >
                <div className="astra-title-sm">One-tap wallet</div>
                <p style={{ margin: "8px 0 0", fontSize: 13, color: "var(--body)" }}>
                  Continue below and confirm with Face ID or your device passcode. No card details
                  are entered on Machi.
                </p>
              </div>
            )}

            <div className="row" style={{ marginTop: 20 }}>
              <Lock size={16} style={{ color: "var(--muted)" }} />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>
                Payments are processed by Stripe. Machi never stores your card or wallet credentials.
              </span>
            </div>
          </div>
        </div>

        <aside className={s.summary}>
          <div className="astra-caption-strong">Order summary</div>
          {summaryLines}
          <button
            type="button"
            className={["astra-btn astra-btn--primary astra-btn--block", s.summaryPay].join(" ")}
            style={{ marginTop: 8, minHeight: 52 }}
            onClick={payNow}
          >
            Pay {total}
          </button>
          <span style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>
            Price includes GST · refundable per the organiser&apos;s policy
          </span>
        </aside>
      </div>

      <div className={s.payBar}>
        <div className="stack">
          <span className="astra-number" style={{ fontSize: 18 }}>
            {total}
          </span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            {count} × eTicket · incl. GST
          </span>
        </div>
        <button
          type="button"
          className={["astra-btn astra-btn--primary", s.payBarCta].join(" ")}
          onClick={payNow}
        >
          Pay {total}
        </button>
      </div>
    </section>
  );
}
