"use client";

/**
 * Commission-recaptured bar chart. Three scenarios side by side on desktop; on
 * a phone the same data reads better as horizontal rows, so the bars rotate
 * rather than shrinking to unreadable slivers.
 */
import { useIsMobile } from "@/lib/hooks";
import s from "./ScenarioChart.module.css";

interface Scenario {
  name: string;
  tickets: string;
  sales: string;
  third: string;
  own: string;
  saved: string;
  h: string;
}

export function ScenarioChart({
  scenarios,
  showSplit = false,
}: {
  scenarios: Scenario[];
  showSplit?: boolean;
}) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className={s.rows}>
        {scenarios.map((sc) => (
          <div key={sc.name} className={s.row}>
            <div className={s.rowHead}>
              <span className="astra-title-sm">{sc.name}</span>
              <span className="astra-number" style={{ fontSize: 15 }}>
                {sc.saved}
              </span>
            </div>
            <div className={s.track}>
              <div className={s.fill} style={{ width: sc.h }} />
            </div>
            <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {sc.tickets} · {sc.sales}
              {showSplit && ` · 3rd party ${sc.third} · Machi ${sc.own}`}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className={s.cols}>
        {scenarios.map((sc) => (
          <div key={sc.name} className={s.col}>
            <span className="astra-number" style={{ fontSize: 16 }}>
              {sc.saved}
            </span>
            <div className={s.bar} style={{ height: sc.h }} />
          </div>
        ))}
      </div>
      <div className={s.legend}>
        {scenarios.map((sc) => (
          <div key={sc.name} className={s.legendItem}>
            <div className="astra-title-sm">{sc.name}</div>
            <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
              {sc.tickets} · {sc.sales}
            </div>
            {showSplit && (
              <div className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                3rd party {sc.third} · Machi {sc.own}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
