"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { detailFor } from "@/lib/data/details";
import { feesFor, money } from "@/lib/format";
import { useApp } from "@/lib/state/AppProvider";
import s from "./confirm.module.css";

function EntryQr() {
  return (
    <svg viewBox="0 0 60 60" width="104" height="104" aria-label="Entry QR code">
      <rect width="60" height="60" fill="#fff" />
      <g fill="#0A0B0D">
        <rect x="4" y="4" width="14" height="14" />
        <rect x="8" y="8" width="6" height="6" fill="#fff" />
        <rect x="42" y="4" width="14" height="14" />
        <rect x="46" y="8" width="6" height="6" fill="#fff" />
        <rect x="4" y="42" width="14" height="14" />
        <rect x="8" y="46" width="6" height="6" fill="#fff" />
        <rect x="26" y="8" width="4" height="4" />
        <rect x="34" y="14" width="4" height="4" />
        <rect x="22" y="22" width="4" height="4" />
        <rect x="40" y="26" width="4" height="4" />
        <rect x="30" y="32" width="4" height="4" />
        <rect x="48" y="34" width="4" height="4" />
        <rect x="24" y="40" width="4" height="4" />
        <rect x="36" y="44" width="4" height="4" />
        <rect x="46" y="48" width="4" height="4" />
        <rect x="28" y="52" width="4" height="4" />
      </g>
    </svg>
  );
}

export default function ConfirmationPage() {
  const router = useRouter();
  const { currency, order, pay } = useApp();
  const detail = detailFor(order.eventId);
  const ev = detail.ev;

  const lines = useMemo(
    () => detail.tiers.map((t) => ({ ...t, qty: order.sel[t.id] ?? 0 })).filter((t) => t.qty > 0),
    [detail.tiers, order.sel]
  );
  const effective = lines.length
    ? lines
    : [{ ...detail.tiers[Math.min(1, detail.tiers.length - 1)], qty: 2 }];
  const subtotal = effective.reduce((n, t) => n + t.qty * t.price, 0);
  const count = effective.reduce((n, t) => n + t.qty, 0);
  const total = money(subtotal + feesFor(subtotal), currency);
  const method =
    pay === "alipay" ? "Alipay" : pay === "wechat" ? "WeChat Pay" : pay === "wallet" ? "Apple / Google Pay" : "Visa";

  return (
    <section className={s.wrap} aria-label="Order confirmed">
      <div className="container container--narrow">
        <span className="astra-overline">Order MC-4821-SG</span>
        <h1 className="m-disp astra-display-lg" style={{ marginTop: 12 }}>
          You&apos;re going.
        </h1>
        <p style={{ margin: "16px 0 0", fontSize: 16, color: "var(--body)" }}>
          {count} eTicket{count > 1 ? "s" : ""} for {ev.title} are in your Machi account and on
          their way to weiling.tan@gmail.com. Paid with {method}.
        </p>

        <div className={s.ticket}>
          <div className={s.stub}>
            <div>
              <div className="astra-overline-dark">{ev.cat}</div>
              <div className={s.stubTitle}>{ev.title}</div>
              <div className="astra-mono" style={{ fontSize: 12, color: "var(--on-dark-soft)", marginTop: 8 }}>
                {detail.dateFull}
              </div>
              <div className="astra-mono" style={{ fontSize: 12, color: "var(--on-dark-soft)" }}>
                {detail.address}
              </div>
            </div>
            <div className={s.qrPlate}>
              <EntryQr />
            </div>
          </div>
          <div className={s.stubBody}>
            {effective.map((t) => (
              <div key={t.id} className={s.line}>
                <span>{t.name}</span>
                <span>
                  {t.qty} ticket{t.qty > 1 ? "s" : ""}
                </span>
              </div>
            ))}
            <div className={s.line}>
              <span>Paid with</span>
              <span>{method}</span>
            </div>
            <div className={s.line}>
              <span>Total paid</span>
              <span>{total}</span>
            </div>
            <div className="row-wrap" style={{ marginTop: 8 }}>
              <button type="button" className="astra-btn astra-btn--outline astra-btn--sm astra-btn--stack">
                Add to calendar
              </button>
              <button type="button" className="astra-btn astra-btn--outline astra-btn--sm astra-btn--stack">
                Add to Apple Wallet
              </button>
              <button
                type="button"
                className="astra-btn astra-btn--ink astra-btn--sm astra-btn--stack"
                onClick={() => router.push(`/events/${ev.id}`)}
              >
                Ask the event agent a question
              </button>
            </div>
          </div>
        </div>

        <div className={s.upsell}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div className="astra-title-sm">Bringing anyone else?</div>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--body)" }}>
              Zone C still has 34 seats. Share the event and they can sit with you.
            </p>
          </div>
          <Link href={`/events/${ev.id}`} className="astra-btn astra-btn--outline-ink astra-btn--stack">
            Share this event
          </Link>
        </div>

        <Link href="/" className="astra-btn astra-btn--soft" style={{ marginTop: 32 }}>
          Back to Machi
        </Link>
      </div>
    </section>
  );
}
