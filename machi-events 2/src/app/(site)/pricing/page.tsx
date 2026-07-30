"use client";

import Link from "next/link";
import { useState } from "react";
import { sgd } from "@/lib/format";
import s from "./pricing.module.css";

const THIRD_PARTY_RATE = 0.18;
const MACHI_RATE = 0.05;

export default function PricingPage() {
  const [price, setPrice] = useState(88);
  const [qty, setQty] = useState(2000);

  const gross = price * qty;
  const machiCost = gross * MACHI_RATE;
  const thirdCost = gross * THIRD_PARTY_RATE;
  const diff = thirdCost - machiCost;

  return (
    <section aria-label="Pricing" style={{ padding: "var(--rhythm-sm) 0 var(--rhythm)" }}>
      <div className="container">
        <span className="astra-overline">Pricing</span>
        <h1 className="m-disp astra-display-xl" style={{ marginTop: 16 }}>
          What you keep.
        </h1>
        <p style={{ margin: "20px 0 0", maxWidth: 620, fontSize: "clamp(15px,1.6vw,17px)", color: "var(--body)" }}>
          Machi charges partners about 5% of ticket sales. Third-party marketplaces charge 15–25% —
          18% is the planning midpoint. Move the sliders.
        </p>

        <div className={s.calc}>
          <div className="stack" style={{ gap: 32 }}>
            <label className="stack" style={{ gap: 12 }}>
              <span className={s.sliderLabel}>
                <span className="astra-caption-strong">Average ticket price</span>
                <span className="astra-number" style={{ fontSize: 20 }}>
                  S${price}
                </span>
              </span>
              <input
                type="range"
                className={s.range}
                min={10}
                max={250}
                step={2}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                aria-label="Average ticket price in SGD"
              />
            </label>

            <label className="stack" style={{ gap: 12 }}>
              <span className={s.sliderLabel}>
                <span className="astra-caption-strong">Tickets sold per month</span>
                <span className="astra-number" style={{ fontSize: 20 }}>
                  {qty.toLocaleString("en-SG")}
                </span>
              </span>
              <input
                type="range"
                className={s.range}
                min={200}
                max={6000}
                step={100}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                aria-label="Tickets sold per month"
              />
            </label>

            <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--body)" }}>
                <span>Monthly ticket sales</span>
                <span className="astra-number" style={{ fontSize: 16 }}>
                  {sgd(gross)}
                </span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: "var(--muted)" }}>
              Own-platform cost assumes Stripe Singapore at 3.4% + S$0.50 per transaction, plus 1%
              on international cards, inside Machi&apos;s ~5% partner fee. Third-party band: 15–25%,
              18% midpoint.
            </p>
          </div>

          <div className="stack" style={{ gap: 16 }}>
            <div className={[s.outCard, s.outDark].join(" ")}>
              <div className="astra-overline-dark">On Machi · ~5%</div>
              <div className="astra-number" style={{ fontSize: "clamp(32px,4vw,44px)", color: "#fff", marginTop: 12 }}>
                {sgd(gross - machiCost)}
              </div>
              <div style={{ fontSize: 13, color: "var(--on-dark-soft)", marginTop: 8 }}>
                Paid out to you · platform fee −{sgd(machiCost)}
              </div>
            </div>

            <div className={s.outCard}>
              <div
                className="astra-mono"
                style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}
              >
                On an 18% marketplace
              </div>
              <div
                className="astra-number"
                style={{ fontSize: "clamp(32px,4vw,44px)", marginTop: 12, color: "var(--muted)" }}
              >
                {sgd(gross - thirdCost)}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>
                Paid out to you · commission −{sgd(thirdCost)}
              </div>
            </div>

            <div className={[s.outCard, s.outStrong].join(" ")}>
              <div className="astra-caption-strong">Difference</div>
              <div className="astra-number" style={{ fontSize: "clamp(32px,4vw,44px)", marginTop: 12 }}>
                +{sgd(diff)}
              </div>
              <div style={{ fontSize: 13, color: "var(--body)", marginTop: 8 }}>
                a month · +{sgd(diff * 12)} a year
              </div>
              <Link
                href="/apply"
                className="astra-btn astra-btn--primary"
                style={{ marginTop: 20, minHeight: 52 }}
              >
                Apply to the network
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
