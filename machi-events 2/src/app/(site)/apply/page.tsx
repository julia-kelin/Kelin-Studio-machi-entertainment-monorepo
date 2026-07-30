"use client";

import { useState } from "react";

export default function ApplyPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section aria-label="Apply" style={{ padding: "var(--rhythm-sm) 0 var(--rhythm)" }}>
      <div className="container" style={{ maxWidth: 1000 }}>
        <div className="grid-2" style={{ gap: "clamp(28px,5vw,64px)", alignItems: "start" }}>
          <div>
            <span className="astra-overline">Apply</span>
            <h1 className="m-disp astra-display-lg" style={{ marginTop: 16 }}>
              Join the network.
            </h1>
            <p style={{ margin: "20px 0 0", fontSize: 16, color: "var(--body)" }}>
              Applications are reviewed by the Machi team, usually within two working days. You keep
              your brand, your pricing and your payouts.
            </p>
            <div className="row-wrap" style={{ marginTop: 40, gap: 40 }}>
              {[
                ["8", "partner organisers"],
                ["1.42M", "SGD monthly network GMV"],
                ["2 days", "average review time"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="astra-stat-value" style={{ fontSize: 36 }}>
                    {v}
                  </div>
                  <div className="astra-stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <form
            className="stack"
            style={{ gap: 16 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            {submitted && (
              <div
                role="status"
                style={{
                  border: "2px solid var(--ink)",
                  borderRadius: "var(--radius-xl)",
                  padding: "clamp(20px,3vw,32px)",
                }}
              >
                <div className="astra-title-md">Application received</div>
                <p style={{ margin: "10px 0 0", fontSize: 14, color: "var(--body)" }}>
                  Machi will be in touch within two working days. Your application appears in the
                  admin Partners queue as Pending.
                </p>
              </div>
            )}
            <label className="astra-field">
              Organisation name *
              <input className="astra-input" placeholder="Causeway Sound" required />
            </label>
            <label className="astra-field">
              Contact name *
              <input className="astra-input" placeholder="Nurul Hidayah" required />
            </label>
            <label className="astra-field">
              Work email *
              <input
                className="astra-input"
                type="email"
                inputMode="email"
                placeholder="nurul@causewaysound.sg"
                required
              />
            </label>
            <label className="astra-field">
              Events per year
              <select className="astra-input">
                <option>1–5</option>
                <option>6–20</option>
                <option>21–50</option>
                <option>50+</option>
              </select>
            </label>
            <label className="astra-field">
              Where do you sell today?
              <textarea
                className="astra-input"
                rows={3}
                style={{ minHeight: 96, resize: "vertical", paddingTop: 14 }}
                placeholder="Klook, box office, Instagram DMs"
              />
            </label>
            <button type="submit" className="astra-btn astra-btn--primary" style={{ minHeight: 52 }}>
              Submit application
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
