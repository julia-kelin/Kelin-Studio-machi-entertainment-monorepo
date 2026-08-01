"use client";

import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/lib/state/AppProvider";
import { CURRENCIES } from "@/lib/format";
import { ChevronDown } from "@/components/ui/Icons";
import s from "./SiteFooter.module.css";

const GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Discover",
    links: [
      { href: "/browse", label: "Events in Singapore" },
      { href: "/category/live-music", label: "Live Music" },
      { href: "/events", label: "This weekend" },
      { href: "/search", label: "Search events" },
    ],
  },
  {
    title: "For organisers",
    links: [
      { href: "/sell", label: "Sell with Machi" },
      { href: "/pricing", label: "Pricing" },
      { href: "/apply", label: "Apply to the network" },
      { href: "/pricing", label: "Payouts and Stripe" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "About Machi" },
      { href: "/browse", label: "Machi Originals" },
      { href: "/help", label: "Press" },
      { href: "/help", label: "Careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/help", label: "Help centre" },
      { href: "/help/find-your-tickets", label: "Find your tickets" },
      { href: "/help/refunds-and-transfers", label: "Refund policy" },
      { href: "/help", label: "Contact us" },
    ],
  },
];

const PAY = [
  { src: "/assets/pay/wechatpay.png", alt: "WeChat Pay", h: 18 },
  { src: "/assets/pay/alipay.png", alt: "Alipay", h: 18 },
  { src: "/assets/pay/visa.png", alt: "Visa", h: 14 },
  { src: "/assets/pay/mastercard.png", alt: "Mastercard", h: 24 },
  { src: "/assets/pay/amex.png", alt: "American Express", h: 24 },
  { src: "/assets/pay/applepay.png", alt: "Apple Pay", h: 20 },
  { src: "/assets/pay/googlepay.png", alt: "Google Pay", h: 16 },
];

export function SiteFooter() {
  const { currency, setCurrency, language, setLanguage } = useApp();

  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.cols}>
          <div className={s.brandCol}>
            <Link href="/" aria-label="Machi home">
              <Image src="/assets/machi-logo.png" alt="Machi" width={134} height={38} />
            </Link>
            <p className={s.tagline}>Singapore live entertainment, sold direct.</p>
          </div>

          {GROUPS.map((g) => (
            <details key={g.title} className={s.group} open>
              <summary>
                {g.title}
                <ChevronDown size={18} />
              </summary>
              <div className={["astra-title-sm", s.colTitle].join(" ")}>{g.title}</div>
              <div className={s.links}>
                {g.links.map((l, i) => (
                  <Link key={`${l.href}-${i}`} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </div>

        <div className={s.payRow}>
          <span className={s.payLabel}>Pay with</span>
          <div className={s.payMarks}>
            {PAY.map((p) => (
              <span key={p.alt} className={s.payMark}>
                {/* Plain <img>: these are tiny fixed-height brand marks with
                    varying intrinsic ratios; next/image adds no value here. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} height={p.h} style={{ width: "auto" }} />
              </span>
            ))}
          </div>
        </div>

        <div className={s.legal}>
          <span className={s.copy}>© 2026 Machi Live Pte Ltd · Singapore</span>
          <select
            className={s.legalSelect}
            aria-label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value === "zh" ? "zh" : "en")}
          >
            <option value="en">English (Singapore)</option>
            <option value="zh">简体中文</option>
          </select>
          <select
            className={s.legalSelect}
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className={s.legalLinks}>
            <Link href="/help">Terms</Link>
            <Link href="/help">Privacy</Link>
            <Link href="/help">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
