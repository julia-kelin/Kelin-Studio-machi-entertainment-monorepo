import { TEAM } from "@/lib/data/console";
import { PageHead } from "@/components/console/Pieces";
import s from "./settings.module.css";

export default function SettingsPage() {
  return (
    <div style={{ maxWidth: 900 }}>
      <PageHead overline="Organisation" title="Settings" />
      <div className="astra-tabs" style={{ marginTop: 20 }}>
        <button type="button" className="astra-tab is-active">
          Organiser profile
        </button>
        <button type="button" className="astra-tab">
          Team
        </button>
        <button type="button" className="astra-tab">
          Payment rails
        </button>
      </div>

      <div className={s.grid}>
        <div
          style={{
            minHeight: 200,
            border: "1px dashed var(--hairline)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            textAlign: "center",
            padding: 16,
          }}
        >
          <span className="astra-title-sm">Organiser logo</span>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>
            Drop a PNG or SVG, min 400×400, max 2 MB
          </span>
        </div>

        <div className="stack" style={{ gap: 16 }}>
          <label className="astra-field">
            Organiser name
            <input className="astra-input" defaultValue="Esplanade Presents" />
          </label>
          <label className="astra-field">
            <span className="row" style={{ justifyContent: "space-between" }}>
              Public bio
              <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted-soft)" }}>
                96 / 500
              </span>
            </span>
            <textarea
              className="astra-input"
              rows={3}
              style={{ minHeight: 96, paddingTop: 14, resize: "vertical" }}
              defaultValue="Concert hall and theatre programming from the bay. On Machi since March 2026."
            />
          </label>

          <div className="astra-card astra-card--flat">
            <div className="astra-caption-strong">Team</div>
            <div className="stack" style={{ marginTop: 14, gap: 12 }}>
              {TEAM.map((t) => (
                <div key={t.name} className="row" style={{ gap: 12 }}>
                  <span className="astra-avatar" style={{ width: 32, height: 32, flexBasis: 32, fontSize: 11 }}>
                    {t.initials}
                  </span>
                  <span style={{ flex: 1, fontSize: 14, color: "var(--ink)" }}>{t.name}</span>
                  <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {t.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="astra-card astra-card--flat">
            <div className="astra-caption-strong">Payment rails</div>
            <p style={{ margin: "10px 0 14px", fontSize: 13, color: "var(--body)" }}>
              Connected via Stripe. Funds settle direct to your account.
            </p>
            <div className="row-wrap" style={{ gap: 8 }}>
              {["Cards", "WeChat Pay", "Alipay", "Apple Pay", "Google Pay"].map((x) => (
                <span key={x} className="astra-badge">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
