import Link from "next/link";
import { HELP_ARTICLES } from "@/lib/data/console";

export const metadata = { title: "Help centre" };

export default function HelpPage() {
  return (
    <section aria-label="Help centre" style={{ padding: "var(--rhythm-sm) 0 var(--rhythm)" }}>
      <div className="container" style={{ maxWidth: 1000, textAlign: "center" }}>
        <span className="astra-overline">Help centre</span>
        <h1 className="m-disp astra-display-lg" style={{ marginTop: 16 }}>
          How can we help?
        </h1>
        <form
          style={{
            margin: "28px auto 0",
            maxWidth: 420,
            display: "flex",
            alignItems: "center",
            gap: 8,
            minHeight: 50,
            padding: "0 6px 0 20px",
            background: "var(--surface-strong)",
            borderRadius: "var(--radius-pill)",
          }}
        >
          <input
            aria-label="Search help articles"
            placeholder="Search help articles"
            style={{
              flex: 1,
              minWidth: 0,
              height: 40,
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: 14,
              color: "var(--ink)",
            }}
          />
          <button type="submit" className="astra-btn astra-btn--ink astra-btn--sm">
            Search
          </button>
        </form>
      </div>

      <div className="container" style={{ maxWidth: 1000, marginTop: 48 }}>
        <div className="grid-3">
          {HELP_ARTICLES.map((a) => (
            <Link
              key={a.slug}
              href={`/help/${a.slug}`}
              className="astra-card astra-card--hover"
              style={{ display: "flex", flexDirection: "column", gap: 8, textDecoration: "none" }}
            >
              <span className="astra-title-sm">{a.name}</span>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: "var(--body)" }}>{a.desc}</span>
            </Link>
          ))}
        </div>

        <div
          className="astra-card"
          style={{
            marginTop: 48,
            display: "flex",
            gap: "var(--space-lg)",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 className="astra-title-md">Still have questions?</h2>
            <p style={{ margin: "8px 0 0", fontSize: 14, color: "var(--body)" }}>
              Every event has its own question desk — it knows that event&apos;s venue, seating and
              refund rules.
            </p>
          </div>
          <Link href="/events/neon-circus" className="astra-btn astra-btn--ink astra-btn--stack">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
