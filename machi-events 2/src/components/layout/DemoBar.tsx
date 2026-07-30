"use client";

/**
 * Presenter bar from the prototype: role switch + a jump-to-screen index.
 * Kept because the deck walkthrough depends on it, but it is dismissible and
 * collapses to just the essentials on a phone.
 */
import { useRouter, usePathname } from "next/navigation";
import { useApp, type Role } from "@/lib/state/AppProvider";
import { Close } from "@/components/ui/Icons";
import s from "./DemoBar.module.css";

/** The prototype's 31-screen index, re-pointed at real routes. */
export const SCREEN_INDEX: { href: string; label: string }[] = [
  { href: "/", label: "01 · Home" },
  { href: "/search", label: "02 · Search" },
  { href: "/events", label: "03 · Filters + map" },
  { href: "/events/neon-circus", label: "04 · Event detail + agent" },
  { href: "/checkout", label: "05 · Checkout" },
  { href: "/checkout/confirmation", label: "06 · Confirmation" },
  { href: "/signin", label: "07 · Sign in" },
  { href: "/browse", label: "08 · Singapore hub" },
  { href: "/category/live-music", label: "09 · Category hub" },
  { href: "/organiser/esplanade", label: "10 · Organiser profile" },
  { href: "/console/events", label: "11 · Organiser events" },
  { href: "/console/events/new", label: "12 · Create event" },
  { href: "/console/events/draft", label: "13 · Page draft" },
  { href: "/console/events/builder", label: "14 · Event builder" },
  { href: "/console/events/tickets", label: "15 · Tickets" },
  { href: "/console/events/publish", label: "16 · Publish review" },
  { href: "/console", label: "17 · Event dashboard" },
  { href: "/console/agent", label: "18 · Agent config" },
  { href: "/console/orders", label: "19 · Orders" },
  { href: "/console/finance", label: "20 · Finance" },
  { href: "/console/marketing", label: "21 · Marketing" },
  { href: "/console/reporting", label: "22 · Reporting" },
  { href: "/console/settings", label: "23 · Settings" },
  { href: "/console/preview", label: "24 · Event preview" },
  { href: "/console/network", label: "25 · Admin overview" },
  { href: "/console/partners", label: "26 · Admin partners" },
  { href: "/sell", label: "27 · Sell with Machi" },
  { href: "/pricing", label: "28 · Pricing calculator" },
  { href: "/apply", label: "29 · Apply" },
  { href: "/help", label: "30 · Help centre" },
  { href: "/help/find-your-tickets", label: "31 · Help article" },
];

const ROLE_HOME: Record<Role, string> = {
  fan: "/",
  partner: "/console/events",
  admin: "/console/network",
};

export function DemoBar() {
  const { role, setRole, showDemoBar, setShowDemoBar } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  if (!showDemoBar) return null;

  const current =
    SCREEN_INDEX.find((x) => x.href === pathname)?.href ??
    SCREEN_INDEX.find((x) => x.href !== "/" && pathname.startsWith(x.href))?.href ??
    "";

  const pick = (r: Role) => {
    setRole(r);
    router.push(ROLE_HOME[r]);
  };

  return (
    <div className={s.bar} role="region" aria-label="Demo controls">
      <span className={s.tag}>Machi demo</span>
      <span className={s.meta}>Sample data · Singapore · SGD · GMT+8</span>
      <div className={s.right}>
        <label className={s.label} htmlFor="m-jump">
          Jump to
        </label>
        <select
          id="m-jump"
          data-dark="true"
          className={s.jump}
          value={current}
          onChange={(e) => router.push(e.target.value)}
          aria-label="Jump to screen"
        >
          {!current && <option value="">Select a screen</option>}
          {SCREEN_INDEX.map((x) => (
            <option key={x.href} value={x.href}>
              {x.label}
            </option>
          ))}
        </select>
        <div className={s.roles} role="radiogroup" aria-label="Demo role">
          {(
            [
              ["fan", "Fan"],
              ["partner", "Partner organiser"],
              ["admin", "Machi admin"],
            ] as [Role, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={role === id}
              onClick={() => pick(id)}
              className={[s.role, role === id ? s.roleOn : "", "tap-sm"].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={[s.hide, "tap-sm"].join(" ")}
          onClick={() => setShowDemoBar(false)}
          aria-label="Hide presenter bar"
        >
          <Close size={14} />
        </button>
      </div>
    </div>
  );
}
