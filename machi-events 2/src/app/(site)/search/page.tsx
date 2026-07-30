"use client";

/**
 * Scripted natural-language search. Reads its query from `?q=` so a result set
 * is linkable and the browser back button behaves. The "thinking → typing"
 * reveal from the prototype is preserved, with the typewriter skipped entirely
 * for users who ask for reduced motion.
 */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  PROMPTS,
  answerFor,
  filterByChips,
  pickScript,
  type Chip,
} from "@/lib/data/search";
import { EventCard } from "@/components/events/EventCard";
import { Check, Search } from "@/components/ui/Icons";
import s from "./search.module.css";

const LATENCY_MS = 950;

function SearchInner() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";

  const script = useMemo(() => (q ? pickScript(q) : null), [q]);
  const [chips, setChips] = useState<Chip[]>([]);
  const [phase, setPhase] = useState<"idle" | "thinking" | "answer">("idle");
  const [typed, setTyped] = useState(0);
  const [followUp, setFollowUp] = useState("");
  const timers = useRef<{ think?: number; type?: number }>({});

  // A new query restarts the whole reveal.
  useEffect(() => {
    window.clearTimeout(timers.current.think);
    window.clearInterval(timers.current.type);
    if (!script) {
      setPhase("idle");
      setChips([]);
      return;
    }
    setChips(script.chips);
    setPhase("thinking");
    setTyped(0);
    timers.current.think = window.setTimeout(() => setPhase("answer"), LATENCY_MS);
    return () => {
      window.clearTimeout(timers.current.think);
      window.clearInterval(timers.current.type);
    };
  }, [script]);

  const results = useMemo(() => (script ? filterByChips(chips) : []), [script, chips]);
  const answer = useMemo(
    () => (script ? answerFor(results, script.note) : ""),
    [script, results]
  );

  // Typewriter reveal of the answer sentence.
  useEffect(() => {
    if (phase !== "answer" || !answer) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTyped(answer.length);
      return;
    }
    setTyped(0);
    timers.current.type = window.setInterval(() => {
      setTyped((t) => {
        if (t + 3 >= answer.length) {
          window.clearInterval(timers.current.type);
          return answer.length;
        }
        return t + 3;
      });
    }, 22);
    return () => window.clearInterval(timers.current.type);
  }, [phase, answer]);

  const removeChip = (id: string) => {
    setChips((c) => c.filter((x) => x.id !== id));
    setPhase("thinking");
    window.clearTimeout(timers.current.think);
    timers.current.think = window.setTimeout(() => setPhase("answer"), 700);
  };

  const run = (term: string) => router.push(`/search?q=${encodeURIComponent(term)}`);

  return (
    <section className={s.wrap} aria-label="Search results">
      <div className="container">
        <div className={s.layout}>
          <div>
            <div className="row" style={{ marginBottom: 24, flexWrap: "wrap" }}>
              <span className="astra-overline">Search results</span>
              <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted-soft)" }}>
                Sample data · live ticket availability
              </span>
            </div>

            {q && (
              <div className={s.userTurn}>
                <div className={s.userBubble}>{q}</div>
              </div>
            )}

            {phase === "idle" && (
              <div className={s.idle}>
                <h1 className="m-disp astra-display-sm">Search for what you want.</h1>
                <p
                  style={{
                    margin: "14px auto 24px",
                    maxWidth: 460,
                    fontSize: 15,
                    color: "var(--body)",
                  }}
                >
                  Search in plain language — group size, budget, night, mood. Machi shows the
                  filters it picked up so you can correct them before you scroll.
                </p>
                <button
                  type="button"
                  className="astra-btn astra-btn--primary astra-btn--stack"
                  style={{ minHeight: 52, whiteSpace: "normal" }}
                  onClick={() => run(PROMPTS[0])}
                >
                  {PROMPTS[0]}
                </button>
              </div>
            )}

            {phase === "thinking" && (
              <div className={s.thinking} role="status" aria-live="polite">
                <Search size={16} />
                <span className="astra-mono" style={{ fontSize: 13, color: "var(--body)" }}>
                  Searching live inventory · ranking what is still on sale
                </span>
              </div>
            )}

            {phase === "answer" && (
              <>
                <div className={s.answer} aria-live="polite">
                  <div className={s.answerHead}>
                    <span className={s.answerPlate}>
                      <Search size={15} />
                    </span>
                    <p className={s.answerText}>{answer.slice(0, typed)}</p>
                  </div>
                  <div className={s.chipBlock}>
                    <div className={s.chipLabel}>Filters applied</div>
                    <div className={s.chipRow}>
                      {chips.map((c) => (
                        <span key={c.id} className={s.chip}>
                          {c.label}
                          <button
                            type="button"
                            className={s.chipX}
                            aria-label={`Remove ${c.label}`}
                            onClick={() => removeChip(c.id)}
                          >
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                          </button>
                        </span>
                      ))}
                      <Link href="/events" className={s.chipSwitch} style={{ display: "inline-flex", alignItems: "center" }}>
                        Switch to filters
                      </Link>
                    </div>
                  </div>
                </div>

                <div
                  className="row-wrap"
                  style={{ marginTop: 32, justifyContent: "space-between" }}
                >
                  <h2 className="astra-title-md">
                    {results.length} {results.length === 1 ? "result" : "results"}
                  </h2>
                  <span className="astra-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    Ranked by fit, then by what is still on sale
                  </span>
                </div>

                <div className="stack" style={{ marginTop: 16, gap: 16 }}>
                  {results.map((ev) => (
                    <div key={ev.id}>
                      <EventCard ev={ev} variant="list" />
                      <div className={s.resultWhy}>
                        <Check size={14} style={{ flex: "0 0 14px", marginTop: 3, color: "var(--primary-active)" }} />
                        <span style={{ fontSize: 13, lineHeight: 1.5, color: "var(--body)" }}>
                          {script?.why[ev.id] ?? "Matches your budget and dates."}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {results.length === 0 && (
                  <div
                    style={{
                      marginTop: 16,
                      border: "1px solid var(--hairline)",
                      borderRadius: "var(--radius-xl)",
                      padding: "clamp(28px,5vw,48px)",
                      textAlign: "center",
                    }}
                  >
                    <div className="astra-title-md">Nothing matches all of those constraints.</div>
                    <p
                      style={{
                        margin: "12px auto 20px",
                        maxWidth: 420,
                        fontSize: 14,
                        color: "var(--body)",
                      }}
                    >
                      Remove a chip above to widen the search, or browse the full Singapore listing.
                    </p>
                    <Link href="/events" className="astra-btn astra-btn--ink">
                      Browse all events
                    </Link>
                  </div>
                )}

                <form
                  className={s.followUp}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (followUp.trim()) {
                      run(followUp.trim());
                      setFollowUp("");
                    }
                  }}
                >
                  <input
                    className={s.followInput}
                    aria-label="Refine your search"
                    placeholder="Refine — cheaper, later or somewhere else"
                    value={followUp}
                    onChange={(e) => setFollowUp(e.target.value)}
                  />
                  <button type="submit" className="astra-btn astra-btn--primary astra-btn--sm">
                    Search
                  </button>
                </form>
              </>
            )}
          </div>

          <aside className={["stack", s.aside].join(" ")} style={{ gap: 16 }}>
            <div className="astra-card astra-card--flat" style={{ borderRadius: "var(--radius-xl)" }}>
              <div className="astra-caption-strong" style={{ marginBottom: 14 }}>
                Popular searches
              </div>
              <div className="stack" style={{ gap: 10 }}>
                {PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => run(p)}
                    style={{
                      textAlign: "left",
                      minHeight: 48,
                      padding: "12px 14px",
                      border: "1px solid var(--hairline)",
                      borderRadius: "var(--radius-md)",
                      background: "var(--canvas)",
                      fontSize: 13,
                      lineHeight: 1.4,
                      color: "var(--ink)",
                      cursor: "pointer",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className={s.rankCard}>
              <div
                className="astra-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--primary)",
                }}
              >
                How results are ranked
              </div>
              <p style={{ margin: "12px 0 0", fontSize: 13, lineHeight: 1.6, color: "var(--on-dark-soft)" }}>
                Results are ranked by fit with your search, then by what is still on sale — never by
                who paid for placement. Change any filter and the list updates.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "64px 0" }} />}>
      <SearchInner />
    </Suspense>
  );
}
