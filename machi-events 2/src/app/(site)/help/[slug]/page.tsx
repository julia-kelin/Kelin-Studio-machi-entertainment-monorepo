"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { HELP_ARTICLES } from "@/lib/data/console";
import s from "./article.module.css";

const SECTIONS = [
  { id: "a1", label: "In your account" },
  { id: "a2", label: "If you paid with WeChat Pay or Alipay" },
  { id: "a3", label: "Transferring a ticket" },
];

export default function HelpArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = HELP_ARTICLES.find((a) => a.slug === slug) ?? HELP_ARTICLES[0];

  return (
    <section aria-label="Help article" style={{ padding: "40px 0 var(--rhythm)" }}>
      <div className="container" style={{ maxWidth: 1100 }}>
        <div className={s.layout}>
          <article className={s.prose}>
            <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: "var(--muted)" }}>
              <Link href="/help">Help centre</Link> › Tickets
            </nav>
            <span className="astra-overline" style={{ display: "block", marginTop: 20 }}>
              Tickets
            </span>
            <h1 className="m-disp astra-display-md" style={{ marginTop: 12 }}>
              {article.name}
            </h1>
            <p style={{ marginTop: 20 }}>
              Every Machi ticket is an <strong>eTicket</strong>. It arrives by email within a minute
              of payment and is always available in your Machi account, even if the email never
              lands.
            </p>

            <h2 className="astra-title-md" id="a1">
              In your account
            </h2>
            <p>
              Open <strong>My Tickets</strong> from the avatar menu. Tickets are grouped by date,
              newest first, with the QR code on each one. Tap a ticket to add it to Apple Wallet or
              Google Wallet.
            </p>

            <h2 className="astra-title-md" id="a2">
              If you paid with WeChat Pay or Alipay
            </h2>
            <p>
              QR payments confirm in about two seconds. If the confirmation is slower, do not pay
              again — the order appears in My Tickets as soon as the wallet reports back, and
              duplicate payments are refunded automatically within 24 hours.
            </p>

            <h2 className="astra-title-md" id="a3">
              Transferring a ticket
            </h2>
            <ol>
              <li>Open the ticket in My Tickets.</li>
              <li>
                Choose <strong>Transfer</strong> and enter the new attendee&apos;s email.
              </li>
              <li>The original QR code is voided and a fresh one is issued to them.</li>
            </ol>

            <div
              className="astra-card"
              style={{
                marginTop: 40,
                display: "flex",
                alignItems: "center",
                gap: "var(--space-base)",
                flexWrap: "wrap",
              }}
            >
              <span className="astra-title-sm" style={{ flex: 1, minWidth: 180 }}>
                Was this helpful?
              </span>
              <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
                Yes
              </button>
              <button type="button" className="astra-btn astra-btn--outline astra-btn--sm">
                No
              </button>
            </div>
          </article>

          <aside className={s.aside}>
            <div className={["astra-card astra-card--flat", s.asideCard].join(" ")} style={{ borderRadius: "var(--radius-xl)" }}>
              <div className="astra-caption-strong" style={{ marginBottom: 12 }}>
                In this article
              </div>
              <div className="stack" style={{ gap: 10 }}>
                {SECTIONS.map((x) => (
                  <a key={x.id} href={`#${x.id}`} style={{ fontSize: 13, color: "var(--body)" }}>
                    {x.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="astra-card astra-card--flat" style={{ borderRadius: "var(--radius-xl)" }}>
              <div className="astra-caption-strong" style={{ marginBottom: 12 }}>
                Related
              </div>
              <div className="stack" style={{ gap: 10 }}>
                {HELP_ARTICLES.filter((a) => a.slug !== article.slug)
                  .slice(0, 3)
                  .map((a) => (
                    <Link key={a.slug} href={`/help/${a.slug}`} style={{ fontSize: 13, color: "var(--body)" }}>
                      {a.name}
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
