"use client";

/** AI page-draft step: a prompt box, then a stepped progress list. */
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GEN_STEPS } from "@/lib/data/console";
import { CheckCircle, Circle } from "@/components/ui/Icons";

const DEFAULT_PROMPT =
  "A 150-minute promenade circus show for 400 people a night at Marina Bay Sands, six acts across three neon-lit rooms, second season, tickets from S$48";

export default function GeneratePage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const start = () => {
    setRunning(true);
    setStep(0);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      setStep((n) => {
        if (n + 1 >= GEN_STEPS.length) {
          window.clearInterval(timer.current);
          window.setTimeout(() => router.push("/console/events/builder"), 500);
          return GEN_STEPS.length;
        }
        return n + 1;
      });
    }, 620);
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "clamp(8px,2vw,24px) 0" }}>
      <span className="astra-overline">Event page draft</span>
      <h1 className="m-disp astra-display-sm" style={{ marginTop: 12 }}>
        Describe the show once.
      </h1>
      <label className="astra-field" style={{ marginTop: 24 }}>
        What are you putting on?
        <textarea
          className="astra-input"
          rows={4}
          style={{ minHeight: 120, paddingTop: 14, resize: "vertical", lineHeight: 1.5 }}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </label>

      {!running ? (
        <button
          type="button"
          className="astra-btn astra-btn--primary astra-btn--stack"
          style={{ marginTop: 16, minHeight: 52 }}
          onClick={start}
        >
          Draft my event page
        </button>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className="astra-card"
          style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}
        >
          {GEN_STEPS.map((label, i) => (
            <div
              key={label}
              className="row"
              style={{
                gap: 12,
                fontSize: 14,
                color: step >= i ? "var(--ink)" : "var(--muted-soft)",
              }}
            >
              <span aria-hidden="true" style={{ width: 16, flex: "0 0 16px" }}>
                {step > i ? (
                  <CheckCircle size={16} weight="fill" />
                ) : (
                  <Circle size={16} weight={step === i ? "fill" : "regular"} />
                )}
              </span>
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
