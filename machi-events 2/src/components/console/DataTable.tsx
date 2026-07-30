"use client";

/**
 * Responsive data table. Above the given breakpoint it renders as a CSS grid
 * with a sticky-styled header row; below it, every row becomes a labelled card.
 * Horizontal scrolling an 8-column table on a phone is the thing this exists to
 * avoid.
 */
import type { ReactNode } from "react";
import { useIsTabletDown } from "@/lib/hooks";
import s from "./Console.module.css";

export interface Column<T> {
  key: string;
  label: string;
  /** Desktop grid track, e.g. "130px" or "minmax(0,1fr)". */
  width: string;
  render: (row: T) => ReactNode;
  /** Promoted to the card headline on mobile. */
  primary?: boolean;
  /** Shown next to the headline on mobile (status pills, totals). */
  trailing?: boolean;
  /** Dropped from the mobile card entirely. */
  hideOnCard?: boolean;
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Force card mode regardless of width (used inside narrow panels). */
  cardsOnly?: boolean;
  caption?: string;
}

export function DataTable<T>({ columns, rows, rowKey, cardsOnly, caption }: Props<T>) {
  const compact = useIsTabletDown() || cardsOnly;
  const template = columns.map((c) => c.width).join(" ");

  if (compact) {
    const primary = columns.find((c) => c.primary) ?? columns[0];
    const trailing = columns.filter((c) => c.trailing);
    const rest = columns.filter(
      (c) => c !== primary && !c.trailing && !c.hideOnCard
    );

    return (
      <div className={s.cards} role="table" aria-label={caption}>
        {rows.map((row) => (
          <div className={s.rowCard} role="row" key={rowKey(row)}>
            <div className={s.rowCardHead}>
              <div className={s.cell} style={{ fontWeight: 600, fontSize: 14 }}>
                {primary.render(row)}
              </div>
              <div className="row" style={{ gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
                {trailing.map((c) => (
                  <div key={c.key}>{c.render(row)}</div>
                ))}
              </div>
            </div>
            <div className={s.rowCardGrid}>
              {rest.map((c) => (
                <div key={c.key} className={s.cell} role="cell">
                  <div className={s.cellLabel}>{c.label}</div>
                  <div className={s.cellValue}>{c.render(row)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={s.table} role="table" aria-label={caption}>
      <div className={s.thead} style={{ gridTemplateColumns: template }} role="row">
        {columns.map((c) => (
          <span key={c.key} className="astra-caption-strong" role="columnheader">
            {c.label}
          </span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={rowKey(row)}
          className={s.trow}
          style={{ gridTemplateColumns: template }}
          role="row"
        >
          {columns.map((c) => (
            <div key={c.key} className={s.cell} role="cell">
              {c.render(row)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
