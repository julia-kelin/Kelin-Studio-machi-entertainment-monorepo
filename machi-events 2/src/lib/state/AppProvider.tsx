"use client";

/**
 * The one piece of cross-route state in the app: currency, city, saved events,
 * the demo role switch, and the in-progress ticket order. Everything else is
 * either derived from the URL or local to a component.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CurrencyCode } from "@/lib/format";

export type Role = "fan" | "partner" | "admin";
export type PayMethod = "card" | "wechat" | "alipay" | "wallet";

export interface OrderDraft {
  eventId: string;
  /** tier id → quantity */
  sel: Record<string, number>;
}

interface AppState {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  city: string;
  setCity: (c: string) => void;

  saved: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;

  role: Role;
  setRole: (r: Role) => void;
  showDemoBar: boolean;
  setShowDemoBar: (v: boolean) => void;

  order: OrderDraft;
  setOrder: (o: OrderDraft) => void;
  setQty: (eventId: string, tierId: string, qty: number) => void;

  pay: PayMethod;
  setPay: (p: PayMethod) => void;
}

const AppCtx = createContext<AppState | null>(null);

const STORAGE_KEY = "machi.ui.v1";

export function AppProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("SGD");
  const [city, setCity] = useState("Singapore");
  const [saved, setSaved] = useState<string[]>([]);
  const [role, setRole] = useState<Role>("fan");
  const [showDemoBar, setShowDemoBar] = useState(true);
  const [order, setOrder] = useState<OrderDraft>({ eventId: "neon-circus", sel: {} });
  const [pay, setPay] = useState<PayMethod>("card");

  // Restore the light UI preferences so a page refresh mid-demo doesn't reset
  // currency or the saved list. Wrapped in try/catch for private-mode Safari.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw) as Partial<{
        currency: CurrencyCode;
        city: string;
        saved: string[];
        showDemoBar: boolean;
      }>;
      if (p.currency) setCurrency(p.currency);
      if (p.city) setCity(p.city);
      if (Array.isArray(p.saved)) setSaved(p.saved);
      if (typeof p.showDemoBar === "boolean") setShowDemoBar(p.showDemoBar);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ currency, city, saved, showDemoBar })
      );
    } catch {
      /* ignore */
    }
  }, [currency, city, saved, showDemoBar]);

  // Keep the sticky-offset custom property in sync with the demo bar so every
  // sticky header/sidebar lands in the right place without prop drilling.
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--demobar-h",
      showDemoBar ? "40px" : "0px"
    );
  }, [showDemoBar]);

  const toggleSaved = useCallback((id: string) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const setQty = useCallback((eventId: string, tierId: string, qty: number) => {
    setOrder((o) => {
      const base = o.eventId === eventId ? o.sel : {};
      return { eventId, sel: { ...base, [tierId]: Math.max(0, qty) } };
    });
  }, []);

  const value = useMemo<AppState>(
    () => ({
      currency, setCurrency,
      city, setCity,
      saved,
      toggleSaved,
      isSaved: (id: string) => saved.includes(id),
      role, setRole,
      showDemoBar, setShowDemoBar,
      order, setOrder, setQty,
      pay, setPay,
    }),
    [currency, city, saved, toggleSaved, role, showDemoBar, order, setQty, pay]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
