"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { detailFor, relatedTo } from "@/lib/data/details";
import { partnerByName } from "@/lib/data/partners";
import { money } from "@/lib/format";
import { useApp } from "@/lib/state/AppProvider";
import { EventCard } from "@/components/events/EventCard";
import { TicketPicker } from "@/components/events/TicketPicker";
import { AgentChat } from "@/components/events/AgentChat";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Lock,
  Pin,
  Share,
} from "@/components/ui/Icons";
import s from "./event.module.css";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const detail = detailFor(id);
  const ev = detail.ev;
  const { currency, isSaved, toggleSaved } = useApp();

  const [gal, setGal] = useState(0);
  const [picker, setPicker] = useState(false);
  const [agent, setAgent] = useState(false);
  const [readMore, setReadMore] = useState(false);

  const partner = partnerByName(ev.org);
  const fromPrice = money(Math.min(...detail.tiers.map((t) => t.price)), currency);
  const related = relatedTo(ev);
  const saved = isSaved(ev.id);

  const tierList = (
    <div className="stack" style={{ gap: 10 }}>
      {detail.tiers.map((t) => (
        <div key={t.id} className={s.tierMini}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{t.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              {t.left === 0 ? "Sold out" : `${t.left} remaining`}
            </div>
          </div>
          <span
            className="astra-mono"
            style={{ fontSize: 13, color: "var(--ink)", whiteSpace: "nowrap" }}
          >
            {money(t.price, currency)}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <article aria-label="Event detail">
      {/* ------------------------------------------------ Poster gallery --- */}
      <div className={s.hero}>
        <div aria-hidden="true" className={s.heroImg} style={{ backgroundImage: `url(${ev.img})` }} />
        <div aria-hidden="true" className={s.heroScrim} />
        <svg viewBox="0 0 600 400" aria-hidden="true" className={s.heroRings} preserveAspectRatio="none">
          <g fill="none" stroke="#289B9B" strokeWidth="1">
            <circle cx="300" cy="200" r="60" />
            <circle cx="300" cy="200" r="110" />
            <circle cx="300" cy="200" r="160" />
            <path d="M0 200H600M300 0V400" />
          </g>
        </svg>
        <div className={s.heroInner}>
          <div className={s.heroKicker}>
            {ev.cat} · {ev.city}
          </div>
          <div className={s.heroPoster}>{ev.short}</div>
          <div className={s.heroMeta}>Image {gal + 1} of 3 · production photography</div>
        </div>
        <button
          type="button"
          className={[s.galBtn, s.galPrev].join(" ")}
          aria-label="Previous image"
          onClick={() => setGal((g) => (g + 2) % 3)}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          className={[s.galBtn, s.galNext].join(" ")}
          aria-label="Next image"
          onClick={() => setGal((g) => (g + 1) % 3)}
        >
          <ChevronRight size={18} />
        </button>
        <div className={s.galDots}>
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === gal}
              className={[s.dot, i === gal ? s.dotOn : ""].join(" ")}
              onClick={() => setGal(i)}
            />
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------- Body ----- */}
      <div className="container" style={{ maxWidth: 1240 }}>
        <div className={s.layout}>
          <div>
            <div className={s.titleRow}>
              <div>
                {ev.badge && <span className={s.evBadge}>{ev.badge}</span>}
                <h1 className={["m-disp", s.evTitle].join(" ")}>{ev.title}</h1>
              </div>
              <div className={s.titleActions}>
                <button
                  type="button"
                  className={s.roundBtn}
                  aria-label={saved ? "Remove from saved" : "Save this event"}
                  aria-pressed={saved}
                  onClick={() => toggleSaved(ev.id)}
                >
                  <Heart size={17} filled={saved} />
                </button>
                <button type="button" className={s.roundBtn} aria-label="Share this event">
                  <Share size={17} />
                </button>
              </div>
            </div>

            {/* Organiser */}
            <div className={s.orgCard}>
              <span className={s.orgPlate}>{ev.orgInitials}</span>
              <div className={s.orgMeta}>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>Organised by</div>
                <Link
                  href={`/organiser/${partner?.id ?? "esplanade"}`}
                  style={{ fontWeight: 600, fontSize: 18, color: "var(--ink)" }}
                >
                  {ev.org}
                </Link>
                <div className="astra-mono" style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                  {ev.followers} followers · {partner?.events ?? 14} events · 3y hosting · 48,200
                  total attendees
                </div>
              </div>
              <button type="button" className="astra-btn astra-btn--outline-ink astra-btn--sm">
                Follow
              </button>
            </div>
            {!ev.original && (
              <p className="astra-mono" style={{ margin: "12px 0 0", fontSize: 12, color: "var(--muted)" }}>
                Presented on Machi by {ev.org}. Machi handles ticketing; the organiser runs the
                event and is paid direct.
              </p>
            )}

            {/* When / where */}
            <div className={s.metaList}>
              <div className={s.metaRow}>
                <span className={s.metaIcon}>
                  <Calendar size={20} />
                </span>
                <div style={{ flex: 1 }}>
                  <div className="astra-title-sm">{detail.dateFull}</div>
                  <button
                    type="button"
                    className="astra-btn astra-btn--outline astra-btn--sm"
                    style={{ marginTop: 8 }}
                  >
                    Add to calendar
                  </button>
                </div>
              </div>
              <div className={s.metaRow}>
                <span className={s.metaIcon}>
                  <Pin size={20} />
                </span>
                <div style={{ flex: 1 }}>
                  <div className="astra-title-sm">{ev.venue}</div>
                  <div style={{ fontSize: 14, color: "var(--body)", marginTop: 2 }}>
                    {detail.address}
                  </div>
                  <button
                    type="button"
                    className="astra-btn astra-btn--outline astra-btn--sm"
                    style={{ marginTop: 8 }}
                  >
                    Get directions
                  </button>
                </div>
              </div>
            </div>

            {/* Tier list, inline where the sidebar is hidden */}
            <section className={[s.block, s.tiersInline].join(" ")}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Tickets</h2>
              <div className="astra-card astra-card--flat">{tierList}</div>
            </section>

            {/* Overview */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Overview</h2>
              {(readMore ? detail.overview : detail.overview.slice(0, 2)).map((p, i) => (
                <p key={i} style={{ margin: "0 0 14px", fontSize: 16, lineHeight: 1.6, color: "var(--body)" }}>
                  {p}
                </p>
              ))}
              {detail.overview.length > 2 && (
                <button
                  type="button"
                  className="astra-btn astra-btn--text"
                  style={{ textDecoration: "underline", fontSize: 14 }}
                  onClick={() => setReadMore((v) => !v)}
                >
                  {readMore ? "Read less" : "Read more"}
                </button>
              )}
            </section>

            {/* Good to know */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Good to know</h2>
              <div className={s.goodGrid}>
                <div className="astra-card astra-card--flat" style={{ borderRadius: "var(--radius-xl)" }}>
                  <div className="astra-caption-strong" style={{ marginBottom: 14 }}>
                    Highlights
                  </div>
                  <div className="stack" style={{ gap: 12 }}>
                    {detail.highlights.map(([k, v]) => (
                      <div key={k} className={s.kvRow}>
                        <span>{k}</span>
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="astra-card astra-card--flat" style={{ borderRadius: "var(--radius-xl)" }}>
                  <div className="astra-caption-strong" style={{ marginBottom: 14 }}>
                    Refund policy
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--body)" }}>
                    {detail.refund}
                  </p>
                </div>
              </div>
            </section>

            {/* Line-up */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Line-up</h2>
              <div className={s.lineupGrid}>
                {detail.lineup.map(([name, role]) => (
                  <div key={name} className={s.lineupRow}>
                    <span className="astra-avatar">
                      {name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="astra-title-sm">{name}</div>
                      <div style={{ fontSize: 13, color: "var(--muted)" }}>{role}</div>
                    </div>
                    <ChevronRight size={16} style={{ color: "var(--muted-soft)" }} />
                  </div>
                ))}
              </div>
            </section>

            {/* Running order */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Running order</h2>
              <div style={{ borderTop: "1px solid var(--hairline)" }}>
                {detail.agenda.map(([time, what]) => (
                  <div key={time + what} className={s.agendaRow}>
                    <span className={s.agendaTime}>{time}</span>
                    <span style={{ fontSize: 15, color: "var(--body)" }}>{what}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Questions fans ask</h2>
              <div className="astra-accordion">
                {detail.faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>
                      {q}
                      <ChevronDown size={18} />
                    </summary>
                    <div className="astra-accordion-body">{a}</div>
                  </details>
                ))}
              </div>
              <button
                type="button"
                className="astra-btn astra-btn--outline-ink"
                style={{ marginTop: 20 }}
                onClick={() => setAgent(true)}
              >
                Ask a question about this event
              </button>
            </section>

            {/* Related */}
            <section className={s.block}>
              <h2 className={["astra-title-lg", s.blockTitle].join(" ")}>Related events</h2>
              <div className="grid-3">
                {related.map((r) => (
                  <EventCard key={r.id} ev={r} />
                ))}
              </div>
            </section>
          </div>

          {/* ------------------------------------------ Purchase aside ---- */}
          <aside className={s.buyAside}>
            <div className={s.buyCard}>
              <div className={s.buyPrice}>
                <span className="astra-number" style={{ fontSize: 26 }}>
                  {fromPrice}
                </span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>per ticket</span>
              </div>
              <div style={{ fontSize: 14, color: "var(--body)", marginTop: 8 }}>
                {detail.dateFull}
              </div>
              <button
                type="button"
                className="astra-btn astra-btn--primary astra-btn--block"
                style={{ marginTop: 20, minHeight: 52 }}
                onClick={() => setPicker(true)}
              >
                Get tickets
              </button>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid var(--hairline-soft)" }}>
                <div className="astra-caption-strong" style={{ marginBottom: 12 }}>
                  Ticket tiers
                </div>
                {tierList}
              </div>

              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid var(--hairline-soft)" }}>
                <div className="astra-caption-strong" style={{ marginBottom: 12 }}>
                  Getting there
                </div>
                <div className={s.miniMap}>
                  <svg viewBox="0 0 320 132" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                    <g stroke="#DEE1E6" fill="none">
                      <path d="M0 44H320M0 88H320M80 0V132M180 0V132M260 0V132" />
                      <path d="M0 100C60 70 120 110 190 76S290 60 320 88" stroke="#A8ACB3" />
                    </g>
                    <circle cx="180" cy="66" r="7" fill="#289B9B" />
                  </svg>
                </div>
                <p style={{ margin: "10px 0 0", fontSize: 12, color: "var(--muted)" }}>
                  {detail.address}
                </p>
              </div>
            </div>

            <div className="astra-card astra-card--flat" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Lock size={18} style={{ flex: "0 0 18px", marginTop: 2, color: "var(--ink)" }} />
              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: "var(--muted)" }}>
                Checkout is handled by Stripe. WeChat Pay, Alipay, cards and wallets accepted. Funds
                settle direct to the organiser.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* ------------------------------ Sticky buy bar (tablet + phone) --- */}
      <div className={s.buyBar}>
        <div className={s.buyBarPrice}>
          <span className="astra-number" style={{ fontSize: 18 }}>
            {fromPrice}
          </span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>
            {ev.dateLabel} · {ev.time}
          </span>
        </div>
        <button
          type="button"
          className={["astra-btn astra-btn--primary", s.buyBarCta].join(" ")}
          onClick={() => setPicker(true)}
        >
          Get tickets
        </button>
      </div>

      <TicketPicker open={picker} onClose={() => setPicker(false)} detail={detail} />
      <AgentChat
        detail={detail}
        open={agent}
        onOpen={() => setAgent(true)}
        onClose={() => setAgent(false)}
      />
    </article>
  );
}
