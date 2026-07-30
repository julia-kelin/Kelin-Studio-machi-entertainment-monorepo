import { TRANSCRIPTS } from "@/lib/data/console";
import { PageHead, Pill } from "@/components/console/Pieces";

export default function AgentConfigPage() {
  return (
    <div style={{ maxWidth: 900 }}>
      <PageHead
        overline="Event question desk"
        title="Neon Circus agent"
        sub="142 questions answered · 3 escalated · 98% deflected. Every answer is drawn from this event's own details."
      />
      <div className="grid-2" style={{ marginTop: 24 }}>
        <div className="astra-card astra-card--flat">
          <div className="astra-caption-strong">Knowledge sources</div>
          <div className="stack" style={{ marginTop: 14, gap: 2 }}>
            {[
              ["Event page, schedule and seat map", true],
              ["Refund and transfer policy", true],
              ["Venue access and accessibility notes", true],
              ["Past transcripts from Season 1", false],
            ].map(([label, on]) => (
              <label key={String(label)} className="astra-checkline">
                <input type="checkbox" defaultChecked={on as boolean} />
                {label}
              </label>
            ))}
          </div>
          <label className="astra-field" style={{ marginTop: 20 }}>
            Tone
            <select className="astra-input">
              <option>Calm and factual</option>
              <option>Warm</option>
              <option>Brief</option>
            </select>
          </label>
          <label className="astra-field" style={{ marginTop: 14 }}>
            Languages
            <input className="astra-input" defaultValue="English, 简体中文, Bahasa Melayu" />
          </label>
          <label className="astra-field" style={{ marginTop: 14 }}>
            Escalate to a human when confidence is below
            <select className="astra-input">
              <option>70%</option>
              <option>80%</option>
              <option>90%</option>
            </select>
          </label>
        </div>

        <div className="stack" style={{ gap: 24 }}>
          <div className="astra-card astra-card--flat">
            <div className="astra-caption-strong">Recent transcripts</div>
            <div className="stack" style={{ marginTop: 14, gap: 12 }}>
              {TRANSCRIPTS.map((t) => (
                <div key={t.q} className="row" style={{ gap: 12, alignItems: "flex-start", fontSize: 13 }}>
                  <span style={{ flex: 1, color: "var(--ink)" }}>{t.q}</span>
                  <Pill tone={t.status === "Escalated" ? "brand" : "strong"}>{t.status}</Pill>
                </div>
              ))}
            </div>
          </div>
          <div className="astra-card astra-card--flat">
            <div className="astra-caption-strong">Couldn&apos;t answer</div>
            <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--body)" }}>
              &quot;Can I bring a service dog into Zone A?&quot; — asked twice. Add an answer and the
              agent will use it immediately.
            </p>
            <button type="button" className="astra-btn astra-btn--outline-ink astra-btn--sm" style={{ marginTop: 14 }}>
              Add an answer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
