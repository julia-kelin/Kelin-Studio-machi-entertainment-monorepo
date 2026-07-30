"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import s from "./signin.module.css";

export default function SignInPage() {
  const router = useRouter();
  return (
    <section className={s.page} aria-label="Sign in">
      <div className={s.card}>
        <Image src="/assets/machi-logo.png" alt="Machi" width={120} height={34} />
        <h1 className="m-disp astra-display-sm" style={{ marginTop: 28 }}>
          Welcome back.
          <br />
          What&apos;s your email?
        </h1>
        <label className="astra-field" style={{ marginTop: 24 }}>
          Email address
          <input
            className="astra-input"
            type="email"
            inputMode="email"
            autoComplete="email"
            defaultValue="weiling.tan@gmail.com"
          />
        </label>
        <button
          type="button"
          className="astra-btn astra-btn--primary astra-btn--block"
          style={{ marginTop: 16, minHeight: 52 }}
          onClick={() => router.push("/")}
        >
          Continue
        </button>
        <div className={s.divider}>
          <span />
          <span className="astra-caption">or continue with</span>
          <span />
        </div>
        <p style={{ margin: "0 0 16px", fontSize: 12, lineHeight: 1.5, color: "var(--muted)" }}>
          By continuing you agree to Machi&apos;s Terms of Service and acknowledge the Privacy
          Policy. Singapore residents: your data is held in ap-southeast-1.
        </p>
        <div className={s.oauth}>
          {["Apple", "Google", "WeChat"].map((p) => (
            <button key={p} type="button" className={s.oauthBtn} aria-label={`Continue with ${p}`}>
              {p}
            </button>
          ))}
        </div>
        <p style={{ margin: "24px 0 0", textAlign: "center", fontSize: 13 }}>
          <Link href="/help">Can&apos;t sign in?</Link>
        </p>
      </div>
    </section>
  );
}
