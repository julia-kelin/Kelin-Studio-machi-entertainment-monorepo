"use client";

import Link from "next/link";
import { useApp } from "@/lib/state/AppProvider";
import { fromLabel } from "@/lib/format";
import type { MachiEvent } from "@/lib/data/events";
import { Heart, Share } from "@/components/ui/Icons";
import s from "./EventCard.module.css";

export type CardVariant = "grid" | "list" | "compact";

interface Props {
  ev: MachiEvent;
  variant?: CardVariant;
  /** Search results attach a one-line rationale under the card. */
  onHover?: (id: string) => void;
}

/** Geometric poster overlay — one of four, keyed off `ev.motif`. */
function Motif({ n }: { n: 1 | 2 | 3 | 4 }) {
  const teal = "#289B9B";
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={s.motif}>
      {n === 1 && (
        <g fill="none" stroke={teal} strokeWidth={1.2}>
          <circle cx="60" cy="60" r="18" />
          <circle cx="60" cy="60" r="32" />
          <circle cx="60" cy="60" r="46" />
          <line x1="60" y1="8" x2="60" y2="112" />
        </g>
      )}
      {n === 2 && (
        <g fill="none" stroke="#ffffff" strokeWidth={1.2}>
          <rect x="20" y="20" width="80" height="80" />
          <rect x="36" y="36" width="48" height="48" />
          <line x1="20" y1="20" x2="100" y2="100" />
          <line x1="100" y1="20" x2="20" y2="100" />
        </g>
      )}
      {n === 3 && (
        <g fill="none" stroke={teal} strokeWidth={1.2}>
          <path d="M10 96 L60 20 L110 96 Z" />
          <path d="M30 96 L60 52 L90 96 Z" />
          <line x1="10" y1="96" x2="110" y2="96" />
        </g>
      )}
      {n === 4 && (
        <g fill="none" stroke="#ffffff" strokeWidth={1.2}>
          <line x1="18" y1="30" x2="102" y2="30" />
          <line x1="18" y1="50" x2="102" y2="50" />
          <line x1="18" y1="70" x2="102" y2="70" />
          <line x1="18" y1="90" x2="102" y2="90" />
          <circle cx="44" cy="30" r="6" fill={teal} stroke="none" />
          <circle cx="72" cy="70" r="6" fill={teal} stroke="none" />
        </g>
      )}
    </svg>
  );
}

function Badge({ ev }: { ev: MachiEvent }) {
  if (!ev.badge) return null;
  const tone = ev.badgeTone ?? "info";
  const cls =
    tone === "critical" ? s.badgeCritical : tone === "warn" ? s.badgeWarn : s.badgeInfo;
  return <span className={[s.badge, cls].join(" ")}>{ev.badge}</span>;
}

export function EventCard({ ev, variant = "grid", onHover }: Props) {
  const { currency, isSaved, toggleSaved } = useApp();
  const saved = isSaved(ev.id);
  const price = ev.badge === "Donation" ? "Donation" : fromLabel(ev.from, currency);
  const dateLine = `${ev.dateLabel} · ${ev.time}${ev.more ? `  +${ev.more} more` : ""}`;

  const stop = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const actions = (
    <div className={variant === "list" ? s.listActions : s.actions}>
      <button
        type="button"
        className={s.iconBtn}
        aria-label={saved ? `Remove ${ev.title} from saved` : `Save ${ev.title}`}
        aria-pressed={saved}
        onClick={(e) => {
          stop(e);
          toggleSaved(ev.id);
        }}
      >
        <Heart size={14} filled={saved} />
      </button>
      <button
        type="button"
        className={[s.iconBtn, "hide-below-sm"].join(" ")}
        aria-label={`Share ${ev.title}`}
        onClick={stop}
      >
        <Share size={14} />
      </button>
    </div>
  );

  const posterBg = { backgroundImage: `url(${ev.img})` };

  if (variant === "compact") {
    return (
      <Link href={`/events/${ev.id}`} className={[s.card, s.compactCard].join(" ")}>
        <div className={s.compactThumb}>
          <div
            aria-hidden="true"
            className={s.posterImg}
            style={{ ...posterBg, opacity: 0.7 }}
          />
          <span>{ev.orgInitials}</span>
        </div>
        <div className={s.compactBody}>
          <div className={s.compactTitle}>{ev.title}</div>
          <div className={s.compactMeta}>
            {ev.dateLabel} · {ev.city}
          </div>
        </div>
        <span className={s.compactPrice}>{price}</span>
      </Link>
    );
  }

  if (variant === "list") {
    return (
      <Link
        href={`/events/${ev.id}`}
        className={[s.card, s.listCard].join(" ")}
        onMouseEnter={onHover ? () => onHover(ev.id) : undefined}
      >
        <div className={s.listPoster}>
          <div aria-hidden="true" className={s.posterImg} style={posterBg} />
          <div aria-hidden="true" className={s.posterScrim} />
          <span className={s.cat}>{ev.cat}</span>
          <span className={s.posterTitle}>{ev.short}</span>
        </div>
        <div className={s.listBody}>
          <div className={s.badgeRow}>
            <Badge ev={ev} />
          </div>
          <h3 className={[s.title, "clamp-2"].join(" ")}>{ev.title}</h3>
          <div className={s.dateLine}>{dateLine}</div>
          <div className={s.venueLine}>
            {ev.city} · {ev.venue}
          </div>
          <div className="row-wrap" style={{ marginTop: 2, gap: 10 }}>
            <span className={s.price}>{price}</span>
            {ev.promo && <span className={s.promo}>{ev.promo}</span>}
          </div>
          <div className="row" style={{ marginTop: "auto", gap: 8, paddingTop: 6 }}>
            <span className={s.orgName}>{ev.org}</span>
            {ev.followers && <span className={s.followers}>{ev.followers} followers</span>}
          </div>
        </div>
        {actions}
      </Link>
    );
  }

  return (
    <Link href={`/events/${ev.id}`} className={[s.card, s.gridCard].join(" ")}>
      <div className={[s.poster, s.posterGrid].join(" ")}>
        <div aria-hidden="true" className={s.posterImg} style={posterBg} />
        <div aria-hidden="true" className={s.posterScrim} />
        <Motif n={ev.motif} />
        <div className={s.posterInner}>
          <div className={s.posterTop}>
            <span className={s.cat}>{ev.cat}</span>
            {ev.original && <span className={s.originalTag}>Machi Original</span>}
          </div>
          <div className={s.posterTitle}>{ev.short}</div>
        </div>
        {actions}
      </div>
      <div className={s.body}>
        <div className={s.badgeRow}>
          <Badge ev={ev} />
        </div>
        <h3 className={[s.title, s.titleGrid, "clamp-2"].join(" ")}>{ev.title}</h3>
        <div className={s.dateLine}>{dateLine}</div>
        <div className={[s.venueLine, "truncate"].join(" ")}>{ev.venue}</div>
        <div className={s.price}>{price}</div>
        <div className={s.orgRow}>
          <span className={s.orgPlate}>{ev.orgInitials}</span>
          <span className={s.orgName}>{ev.org}</span>
          {ev.followers && <span className={s.followers}>{ev.followers} followers</span>}
        </div>
      </div>
    </Link>
  );
}

/** Wrapper that gives a card a fixed rail width. */
export function RailItem({ children }: { children: React.ReactNode }) {
  return <div className={s.railItem}>{children}</div>;
}
