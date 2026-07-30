"use client";

/**
 * Horizontal card rail. Desktop gets prev/next buttons; touch devices get
 * native momentum scrolling with snap points and no arrows (a swipe rail with
 * visible arrows tests badly — people tap the arrow instead of swiping).
 */
import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@/components/ui/Icons";
import s from "./Rail.module.css";

interface Props {
  title: string;
  titleId?: string;
  seeAllHref?: string;
  seeAllLabel?: string;
  children: ReactNode;
}

export function EventRail({
  title,
  titleId,
  seeAllHref,
  seeAllLabel = "See all",
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const nudge = (dir: -1 | 1) =>
    ref.current?.scrollBy({ left: dir * Math.min(624, ref.current.clientWidth * 0.9), behavior: "smooth" });

  return (
    <>
      <div className={s.head}>
        <h2 id={titleId} className="astra-title-lg">
          {title}
        </h2>
        <div className={s.controls}>
          <div className={[s.controls, s.arrows].join(" ")}>
            <button
              type="button"
              className={s.circBtn}
              aria-label="Scroll left"
              onClick={() => nudge(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className={s.circBtn}
              aria-label="Scroll right"
              onClick={() => nudge(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
          {seeAllHref && (
            <Link
              href={seeAllHref}
              style={{ fontSize: 14, fontWeight: 600, color: "var(--primary-active)" }}
            >
              {seeAllLabel}
            </Link>
          )}
        </div>
      </div>
      <div className="rail rail--bleed" ref={ref}>
        {children}
      </div>
    </>
  );
}
