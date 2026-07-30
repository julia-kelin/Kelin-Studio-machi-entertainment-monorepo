"use client";

/** Small shared console primitives: stat cards, bar chart, page heading. */
import type { ReactNode } from "react";
import s from "./Console.module.css";

export function PageHead({
  title,
  sub,
  overline,
  action,
}: {
  title: string;
  sub?: ReactNode;
  overline?: string;
  action?: ReactNode;
}) {
  return (
    <div className={s.pageHead}>
      <div>
        {overline && <span className="astra-overline">{overline}</span>}
        <h1 className={["m-disp", s.h1].join(" ")} style={{ marginTop: overline ? 12 : 0 }}>
          {title}
        </h1>
        {sub && (
          <p style={{ margin: "8px 0 0", fontSize: 14, color: "var(--body)" }}>{sub}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  meta,
  progress,
  dark,
  children,
}: {
  label: string;
  value?: ReactNode;
  meta?: ReactNode;
  progress?: number;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={[s.statCard, dark ? s.statDark : ""].join(" ")}>
      <div
        className="astra-caption-strong"
        style={{ color: dark ? "var(--primary)" : "var(--muted)" }}
      >
        {label}
      </div>
      {value !== undefined && (
        <div
          className="astra-number"
          style={{ fontSize: "clamp(28px,3.4vw,40px)", marginTop: 10, color: dark ? "#fff" : undefined }}
        >
          {value}
        </div>
      )}
      {children}
      {progress !== undefined && (
        <div className={s.progress}>
          <div className={s.progressFill} style={{ width: `${progress}%` }} />
        </div>
      )}
      {meta && (
        <div
          style={{
            fontSize: 12,
            color: dark ? "var(--on-dark-soft)" : "var(--muted)",
            marginTop: 6,
          }}
        >
          {meta}
        </div>
      )}
    </div>
  );
}

export function BarChart({ bars }: { bars: { height: number; recent: boolean }[] }) {
  return (
    <div className={s.chart} role="img" aria-label="Ticket sales trend">
      {bars.map((b, i) => (
        <div
          key={i}
          className={[s.bar, b.recent ? s.barRecent : ""].join(" ")}
          style={{ height: `${b.height}%` }}
        />
      ))}
    </div>
  );
}

export function Pill({
  children,
  tone = "soft",
}: {
  children: ReactNode;
  tone?: "soft" | "strong" | "brand" | "faded";
}) {
  const cls =
    tone === "strong" ? s.pillStrong : tone === "brand" ? s.pillBrand : tone === "faded" ? s.pillFaded : "";
  return <span className={[s.pill, cls].join(" ")}>{children}</span>;
}

export const consoleStyles = s;
