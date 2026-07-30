"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/state/AppProvider";
import s from "./Console.module.css";

const BASE = [
  { href: "/console", label: "Home" },
  { href: "/console/events", label: "Events" },
  { href: "/console/orders", label: "Orders" },
  { href: "/console/marketing", label: "Marketing" },
  { href: "/console/reporting", label: "Reporting" },
  { href: "/console/finance", label: "Finance" },
  { href: "/console/settings", label: "Settings" },
];

const ADMIN = [
  { href: "/console/network", label: "Network" },
  { href: "/console/partners", label: "Partners" },
];

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useApp();
  const isAdmin = role === "admin";
  const nav = isAdmin ? [...BASE, ...ADMIN] : BASE;

  const active = (href: string) =>
    href === "/console" ? pathname === "/console" : pathname.startsWith(href);

  return (
    <div className={s.shell}>
      <nav className={s.rail} aria-label="Organiser sections">
        <Link href="/" className={s.railLogo} aria-label="Machi home">
          <Image src="/assets/machi-logo.png" alt="Machi" width={98} height={28} />
        </Link>
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={[s.railBtn, active(n.href) ? s.railBtnOn : ""].join(" ")}
            aria-current={active(n.href) ? "page" : undefined}
          >
            {n.label}
          </Link>
        ))}
        <div className={s.railFoot}>
          <Link href="/help" className={s.railBtn}>
            Help
          </Link>
          <Link href="/console/preview" className={s.railBtn}>
            Preview
          </Link>
        </div>
      </nav>

      <div className={s.main}>
        <div className={s.topbar}>
          <div className={s.orgName}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>
              {isAdmin ? "Machi Live (admin)" : "Esplanade Presents"}
            </span>
            <span className="astra-mono" style={{ fontSize: 10, color: "var(--muted)" }}>
              {isAdmin ? "Machi admin · all partners" : "Partner organiser · own events only"}
            </span>
          </div>
          <div className={s.topActions}>
            <button
              type="button"
              className="astra-btn astra-btn--outline astra-btn--sm hide-below-md"
              onClick={() => router.push("/console/preview")}
            >
              Preview event
            </button>
            <button
              type="button"
              className="astra-btn astra-btn--primary astra-btn--sm"
              onClick={() => router.push("/console/events/new")}
            >
              + Create
            </button>
            <span className={s.avatar}>{isAdmin ? "ML" : "EP"}</span>
          </div>
        </div>

        <div className={s.tabStrip} role="navigation" aria-label="Organiser sections (compact)">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={[s.tab, active(n.href) ? s.tabOn : ""].join(" ")}
              aria-current={active(n.href) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </div>

        <div className={s.body}>{children}</div>
      </div>
    </div>
  );
}
