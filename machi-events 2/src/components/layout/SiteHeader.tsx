"use client";

/**
 * Site header.
 *   ≥1024  logo · inline search pill · nav links · currency · language · Sign in
 *   768–1023  logo · inline search pill · language · hamburger (links collapse)
 *   <768   logo · search icon · language · hamburger. The search icon opens a
 *          full-screen sheet with the popular-prompt list, which is the
 *          expected mobile search pattern — a 300px-wide inline pill is not.
 */
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/state/AppProvider";
import { CURRENCIES, type CurrencyCode } from "@/lib/format";
import type { Language } from "@/lib/i18n";
import { PROMPTS } from "@/lib/data/search";
import { Overlay } from "@/components/ui/Overlay";
import { ArrowRight, Globe, Menu, Search } from "@/components/ui/Icons";
import { NavSelectPill, type NavSelectOption } from "@/components/ui/NavSelectPill";
import s from "./SiteHeader.module.css";

const NAV = [
  { href: "/browse", label: "Browse" },
  { href: "/sell", label: "Sell with Machi" },
  { href: "/help", label: "Help" },
];

const CURRENCY_OPTIONS: readonly NavSelectOption<CurrencyCode>[] = CURRENCIES.map((code) => ({
  value: code,
  label: code,
  triggerLabel: code,
}));

const LANGUAGE_OPTIONS: readonly NavSelectOption<Language>[] = [
  { value: "en", label: "English", triggerLabel: "EN" },
  { value: "zh", label: "简体中文", triggerLabel: "中文" },
];

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { currency, setCurrency, language, setLanguage } = useApp();
  const [q, setQ] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [searchSheet, setSearchSheet] = useState(false);
  const sheetInput = useRef<HTMLInputElement>(null);

  // Close both overlays on navigation so a back-swipe never leaves them open.
  useEffect(() => {
    setDrawer(false);
    setSearchSheet(false);
  }, [pathname]);

  useEffect(() => {
    if (searchSheet) setTimeout(() => sheetInput.current?.focus(), 60);
  }, [searchSheet]);

  const go = (query: string) => {
    const term = query.trim() || PROMPTS[0];
    setSearchSheet(false);
    setDrawer(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <>
      <header className={s.header}>
        <div className={s.inner}>
          <Link href="/" className={s.logo} aria-label="Machi home">
            <Image src="/assets/machi-logo.png" alt="Machi" width={49} height={34} priority />
          </Link>

          {/* Inline search: tablet and up */}
          <form
            className={[s.searchForm, "hide-below-md"].join(" ")}
            onSubmit={(e) => {
              e.preventDefault();
              go(q);
            }}
          >
            <Search size={15} />
            <input
              className={s.searchInput}
              aria-label="Search events"
              placeholder="Search events, artists or venues"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit" className={s.searchGo} aria-label="Search">
              <ArrowRight size={15} />
            </button>
          </form>

          {/* Desktop nav */}
          <nav className={[s.nav, "hide-below-lg"].join(" ")} aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={[s.navLink, pathname.startsWith(n.href) ? s.navLinkOn : ""].join(" ")}
              >
                {n.label}
              </Link>
            ))}
            <NavSelectPill
              ariaLabel="Choose currency"
              value={currency}
              options={CURRENCY_OPTIONS}
              onChange={setCurrency}
            />
            <NavSelectPill
              ariaLabel="Choose language"
              value={language}
              options={LANGUAGE_OPTIONS}
              onChange={setLanguage}
              leadingIcon={Globe}
            />
            <button type="button" className={s.signIn} onClick={() => router.push("/signin")}>
              Sign in
            </button>
          </nav>

          {/* Tablet + phone tools */}
          <div className={[s.mobileTools, "hide-above-lg"].join(" ")}>
            <button
              type="button"
              className={[s.iconBtn, "hide-above-md"].join(" ")}
              onClick={() => setSearchSheet(true)}
              aria-label="Search events"
            >
              <Search size={18} />
            </button>
            <NavSelectPill
              ariaLabel="Choose language"
              value={language}
              options={LANGUAGE_OPTIONS}
              onChange={setLanguage}
              leadingIcon={Globe}
            />
            <button
              type="button"
              className={s.iconBtn}
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              aria-expanded={drawer}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in navigation */}
      <Overlay
        open={drawer}
        onClose={() => setDrawer(false)}
        label="Menu"
        title="Menu"
        variant="drawer"
      >
        <nav className={s.drawerNav} aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={s.drawerLink}>
              {n.label}
              <ArrowRight size={16} />
            </Link>
          ))}
          <Link href="/pricing" className={s.drawerLink}>
            Pricing
            <ArrowRight size={16} />
          </Link>
          <Link href="/console/events" className={s.drawerLink}>
            Organiser console
            <ArrowRight size={16} />
          </Link>
        </nav>
        <div className={s.drawerSection}>
          <div className={s.selectorField}>
            <span>Language</span>
            <NavSelectPill
              ariaLabel="Choose language"
              value={language}
              options={LANGUAGE_OPTIONS}
              onChange={setLanguage}
              leadingIcon={Globe}
              fullWidth
            />
          </div>
          <div className={s.selectorField}>
            <span>Currency</span>
            <NavSelectPill
              ariaLabel="Choose currency"
              value={currency}
              options={CURRENCY_OPTIONS}
              onChange={setCurrency}
              fullWidth
            />
          </div>
          <button
            type="button"
            className="astra-btn astra-btn--ink astra-btn--block"
            onClick={() => {
              setDrawer(false);
              router.push("/signin");
            }}
          >
            Sign in
          </button>
        </div>
      </Overlay>

      {/* Full-screen mobile search */}
      <Overlay
        open={searchSheet}
        onClose={() => setSearchSheet(false)}
        label="Search events"
        title="Search"
        fullOnMobile
      >
        <form
          className={s.sheetSearch}
          onSubmit={(e) => {
            e.preventDefault();
            go(q);
          }}
        >
          <Search size={17} />
          <input
            ref={sheetInput}
            className={s.searchInput}
            style={{ height: 40 }}
            aria-label="Search events"
            placeholder="Events, artists or venues"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="submit" className={s.searchGo} aria-label="Search">
            <ArrowRight size={15} />
          </button>
        </form>
        <p className="astra-caption" style={{ margin: "14px 0 0" }}>
          Search in plain language — group size, budget, night, mood.
        </p>
        <div className={s.promptList}>
          {PROMPTS.map((p) => (
            <button key={p} type="button" className={s.prompt} onClick={() => go(p)}>
              {p}
            </button>
          ))}
        </div>
      </Overlay>
    </>
  );
}
