"use client";

/**
 * Faceted browse. Three columns on a wide desktop (filters · results · map).
 * The map drops out below 1280 and returns as a full-screen sheet; the filter
 * rail becomes a bottom sheet below 1024 — both reachable from a sticky
 * toolbar, which is the standard mobile marketplace pattern.
 */
import { useMemo, useState } from "react";
import { CATEGORIES, CITIES, EVENTS, type MachiEvent } from "@/lib/data/events";
import { useApp } from "@/lib/state/AppProvider";
import { CURRENCIES } from "@/lib/format";
import { EventCard } from "@/components/events/EventCard";
import { Overlay } from "@/components/ui/Overlay";
import { Close, Filter, MapIcon } from "@/components/ui/Icons";
import s from "./events.module.css";

interface Facets {
  cat?: string;
  city?: string;
  free?: boolean;
}

export default function FacetedPage() {
  const { currency, setCurrency } = useApp();
  const [facets, setFacets] = useState<Facets>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [filterSheet, setFilterSheet] = useState(false);
  const [mapSheet, setMapSheet] = useState(false);
  const [mapOn, setMapOn] = useState(true);

  const results = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          (!facets.cat || e.cat === facets.cat) &&
          (!facets.free || !e.from) &&
          (!facets.city || e.city === facets.city)
      ),
    [facets]
  );

  const applied = [
    facets.cat && { id: "cat" as const, label: facets.cat },
    facets.city && { id: "city" as const, label: facets.city },
    facets.free && { id: "free" as const, label: "Free entry" },
  ].filter(Boolean) as { id: keyof Facets; label: string }[];

  const drop = (id: keyof Facets) =>
    setFacets((f) => {
      const next = { ...f };
      delete next[id];
      return next;
    });

  const filterControls = (
    <div className={s.sheetGroups}>
      <label className="astra-field">
        <span className="astra-caption-strong">Category</span>
        <select
          className="astra-input"
          value={facets.cat ?? ""}
          onChange={(e) => setFacets((f) => ({ ...f, cat: e.target.value || undefined }))}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <label className="astra-field">
        <span className="astra-caption-strong">Neighbourhood / city</span>
        <select
          className="astra-input"
          value={facets.city ?? ""}
          onChange={(e) => setFacets((f) => ({ ...f, city: e.target.value || undefined }))}
        >
          <option value="">Anywhere</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option>Online</option>
        </select>
      </label>

      <div className="stack" style={{ gap: 2 }}>
        <div className="astra-caption-strong" style={{ marginBottom: 8 }}>
          Price
        </div>
        <label className="astra-checkline">
          <input
            type="checkbox"
            checked={!!facets.free}
            onChange={(e) => setFacets((f) => ({ ...f, free: e.target.checked || undefined }))}
          />
          Free entry only
        </label>
        <label className="astra-checkline">
          <input type="checkbox" />
          Only organisers I follow
        </label>
        <label className="astra-checkline">
          <input type="checkbox" />
          Accepts WeChat Pay / Alipay
        </label>
      </div>

      <label className="astra-field">
        <span className="astra-caption-strong">Currency</span>
        <select
          className="astra-input"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
        >
          {CURRENCIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      <button type="button" className="astra-btn astra-btn--outline" onClick={() => setFacets({})}>
        Clear all
      </button>
    </div>
  );

  return (
    <section className={s.wrap} aria-label="Browse events">
      <div className="container container--xwide">
        <h1 className="m-disp astra-display-md">Events in Singapore</h1>
        <p style={{ margin: "12px 0 0", maxWidth: 640, fontSize: 15, color: "var(--body)" }}>
          {results.length} events · Singapore and the region. Prices in {currency}. Times are GMT+8.
        </p>

        <div className={s.layout}>
          {/* Desktop filter rail */}
          <form className={s.filterRail} aria-label="Filters">
            {filterControls}
          </form>

          {/* Results */}
          <div>
            <div className={s.toolbar}>
              <span className={s.count}>{results.length} events · Singapore and the region</span>
              {applied.map((f) => (
                <span key={f.id} className={s.appliedChip}>
                  {f.label}
                  <button
                    type="button"
                    className={s.appliedX}
                    aria-label={`Remove ${f.label}`}
                    onClick={() => drop(f.id)}
                  >
                    <Close size={9} />
                  </button>
                </span>
              ))}
              <div className="spacer row" style={{ gap: 8 }}>
                <button
                  type="button"
                  className={["astra-btn astra-btn--outline astra-btn--sm", "hide-above-lg"].join(" ")}
                  onClick={() => setFilterSheet(true)}
                >
                  <Filter size={15} />
                  Filters{applied.length ? ` (${applied.length})` : ""}
                </button>
                <button
                  type="button"
                  className={["astra-btn astra-btn--outline astra-btn--sm", "hide-above-lg"].join(" ")}
                  onClick={() => setMapSheet(true)}
                >
                  <MapIcon size={15} />
                  Map
                </button>
                <button
                  type="button"
                  className={["astra-btn astra-btn--outline astra-btn--sm", "hide-below-lg"].join(" ")}
                  onClick={() => setMapOn((v) => !v)}
                >
                  Map {mapOn ? "off" : "on"}
                </button>
              </div>
            </div>

            <div className={s.results}>
              {results.map((ev) => (
                <EventCard key={ev.id} ev={ev} variant="list" onHover={setHovered} />
              ))}
            </div>

            {results.length === 0 && (
              <div className="astra-card" style={{ textAlign: "center" }}>
                <div className="astra-title-md">No events match those filters.</div>
                <p className="astra-body-sm" style={{ margin: "10px 0 18px" }}>
                  Clear a filter to widen the search.
                </p>
                <button
                  type="button"
                  className="astra-btn astra-btn--ink"
                  onClick={() => setFacets({})}
                >
                  Clear all filters
                </button>
              </div>
            )}

            <div className={s.pager}>
              <span className={s.count}>Showing 1–{results.length} of 184 events</span>
              <div className={s.pageBtns}>
                <button type="button" className={[s.pageBtn, s.pageBtnOff].join(" ")} disabled>
                  Previous
                </button>
                <button type="button" className={[s.pageBtn, s.pageBtnOn].join(" ")}>
                  1
                </button>
                <button type="button" className={s.pageBtn}>
                  2
                </button>
                <button type="button" className={s.pageBtn}>
                  3
                </button>
                <button type="button" className={s.pageBtn}>
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Desktop map */}
          {mapOn && (
            <aside className={s.mapAside} aria-label="Map of results">
              <ResultMap
                results={results}
                hovered={hovered}
                onHover={setHovered}
                onLeave={() => setHovered(null)}
              />
              <p style={{ margin: 0, fontSize: 12, color: "var(--muted)" }}>
                Hover a result or a pin to link the two. Click a pin to open the event.
              </p>
            </aside>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <Overlay
        open={filterSheet}
        onClose={() => setFilterSheet(false)}
        label="Filters"
        title="Filters"
        footer={
          <>
            <button
              type="button"
              className="astra-btn astra-btn--soft"
              onClick={() => setFacets({})}
            >
              Clear all
            </button>
            <button
              type="button"
              className="astra-btn astra-btn--primary"
              onClick={() => setFilterSheet(false)}
            >
              Show {results.length} events
            </button>
          </>
        }
      >
        {filterControls}
      </Overlay>

      {/* Mobile map sheet */}
      <Overlay
        open={mapSheet}
        onClose={() => setMapSheet(false)}
        label="Map of results"
        title="Map"
        subtitle={`${results.length} events`}
        fullOnMobile
        bare
      >
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <ResultMap
            results={results}
            hovered={hovered}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
            fill
          />
        </div>
      </Overlay>
    </section>
  );
}

/** Stylised city map. Pins are laid out deterministically from list order. */
function ResultMap({
  results,
  hovered,
  onHover,
  onLeave,
  fill = false,
}: {
  results: MachiEvent[];
  hovered: string | null;
  onHover: (id: string) => void;
  onLeave: () => void;
  fill?: boolean;
}) {
  return (
    <div
      className={[s.mapBox, fill ? s.mapSheetBox : ""].join(" ")}
      onMouseLeave={onLeave}
      style={fill ? { flex: 1 } : undefined}
    >
      <svg viewBox="0 0 320 520" aria-hidden="true" className={s.mapSvg} preserveAspectRatio="none">
        <g stroke="#DEE1E6" strokeWidth="1" fill="none">
          <path d="M0 120 H320 M0 240 H320 M0 360 H320 M80 0 V520 M160 0 V520 M240 0 V520" />
          <path d="M20 300 C90 250 140 330 200 280 S300 250 320 300" stroke="#A8ACB3" />
        </g>
        <text x="18" y="34" fontFamily="var(--font-mono)" fontSize="10" fill="#7C828A">
          MARINA BAY
        </text>
        <text x="200" y="200" fontFamily="var(--font-mono)" fontSize="10" fill="#7C828A">
          BUGIS
        </text>
        <text x="24" y="420" fontFamily="var(--font-mono)" fontSize="10" fill="#7C828A">
          SENTOSA
        </text>
      </svg>
      {results.slice(0, 12).map((e, i) => (
        <a
          key={e.id}
          href={`/events/${e.id}`}
          className={[s.pin, hovered === e.id ? s.pinOn : ""].join(" ")}
          style={{ left: `${14 + ((i * 37) % 68)}%`, top: `${12 + ((i * 53) % 72)}%` }}
          onMouseEnter={() => onHover(e.id)}
        >
          {e.short}
        </a>
      ))}
    </div>
  );
}
