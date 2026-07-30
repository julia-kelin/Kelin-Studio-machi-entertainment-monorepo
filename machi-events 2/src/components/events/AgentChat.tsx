"use client";

/**
 * Per-event question desk. A floating 380px panel on desktop, a full-screen
 * sheet on a phone. Answers are drawn only from this event's own detail record,
 * which is the product promise the prototype makes on screen.
 */
import { useEffect, useRef, useState } from "react";
import { agentScript, type EventDetail } from "@/lib/data/details";
import { useBodyLock, useEscape, useIsMobile } from "@/lib/hooks";
import { Close } from "@/components/ui/Icons";
import s from "./Ticketing.module.css";

interface Msg {
  role: "you" | "agent";
  text: string;
}

export function AgentChat({
  detail,
  open,
  onOpen,
  onClose,
}: {
  detail: EventDetail;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const isMobile = useIsMobile();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);
  const seeds = agentScript(detail);

  useBodyLock(open && isMobile);
  useEscape(open, onClose);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (a: { q: string; a: string }) => {
    setMsgs((m) => [...m, { role: "you", text: a.q }]);
    setTyping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMsgs((m) => [...m, { role: "agent", text: a.a }]);
      setTyping(false);
    }, 900);
  };

  const panel = (
    <div
      role="dialog"
      aria-label="Event questions"
      className={[
        "astra-card",
        s.agentPanel,
        isMobile ? "" : "",
      ].join(" ")}
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        padding: 0,
        background: "var(--canvas)",
        boxShadow: "0 16px 48px rgba(10,11,13,0.2)",
        ...(isMobile
          ? {
              position: "fixed",
              inset: 0,
              width: "100%",
              height: "100dvh",
              maxHeight: "100dvh",
              borderRadius: 0,
              border: "none",
              zIndex: 95,
            }
          : {}),
      }}
    >
      <div className={s.agentHead}>
        <span className={s.agentPlate}>?</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{detail.ev.title}</div>
          <div style={{ fontSize: 12, color: "var(--on-dark-soft)", marginTop: 2 }}>
            Ask anything about {detail.ev.title.replace("Machi Live: ", "")}.
          </div>
        </div>
        <button type="button" className={s.agentClose} aria-label="Close agent" onClick={onClose}>
          <Close size={14} />
        </button>
      </div>

      <div className={s.agentLog} ref={logRef} aria-live="polite">
        <div className={s.agentNote}>
          Answers cover this event only — venue, seating, refunds, accessibility and payment. In
          English, 中文 or Bahasa Melayu.
        </div>
        {msgs.map((m, i) => (
          <div
            key={i}
            className={[s.msg, m.role === "you" ? s.msgYou : s.msgAgent].join(" ")}
          >
            {m.text}
          </div>
        ))}
        {typing && <div className={s.typing}>Checking this event&apos;s details…</div>}
      </div>

      <div className={s.seedRow}>
        {seeds.map((a) => (
          <button key={a.q} type="button" className={s.seed} onClick={() => ask(a)}>
            {a.q}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={s.fabWrap}>
      {open && panel}
      {!(open && isMobile) && (
        <button type="button" className={s.fab} onClick={onOpen} aria-expanded={open}>
          <span className={s.fabDot}>?</span>
          <span className={s.fabLabel}>Ask about this event</span>
        </button>
      )}
    </div>
  );
}
