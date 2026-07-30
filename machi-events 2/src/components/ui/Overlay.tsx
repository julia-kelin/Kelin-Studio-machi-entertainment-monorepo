"use client";

/**
 * One overlay primitive behind every modal in the app. On desktop it renders a
 * centred dialog (or a right-edge drawer); at phone widths the same instance
 * becomes a bottom sheet with a grab handle — the platform-native pattern —
 * without the caller changing anything.
 */
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useBodyLock, useEscape } from "@/lib/hooks";
import { Close } from "./Icons";
import s from "./Overlay.module.css";

export interface OverlayProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Visible header. Omit for chrome-free panels that draw their own head. */
  title?: ReactNode;
  subtitle?: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "modal" | "drawer";
  /** Mobile only: fill the viewport instead of sitting as a partial sheet. */
  fullOnMobile?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  /** Replaces the default padded scroll body with raw children. */
  bare?: boolean;
}

export function Overlay({
  open,
  onClose,
  label,
  title,
  subtitle,
  size = "md",
  variant = "modal",
  fullOnMobile = false,
  children,
  footer,
  bare = false,
}: OverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyLock(open);
  useEscape(open, onClose);

  // Move focus into the panel when it opens so screen readers and keyboards
  // land inside the dialog rather than back at the top of the page.
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  const onScrim = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  if (!open) return null;
  if (typeof document === "undefined") return null;

  const sizeClass = size === "sm" ? s.sizeSm : size === "lg" ? s.sizeLg : s.sizeMd;

  return createPortal(
    <div
      className={[s.scrim, variant === "drawer" ? s.drawerScrim : ""].join(" ")}
      onMouseDown={onScrim}
      role="presentation"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={[
          s.panel,
          variant === "drawer" ? s.drawer : sizeClass,
          fullOnMobile ? s.full : "",
        ].join(" ")}
      >
        <span className={s.handle} aria-hidden="true" />
        {(title || subtitle) && (
          <div className={s.head}>
            <div className={s.headTitle}>
              {title && <span className="astra-title-sm truncate">{title}</span>}
              {subtitle && (
                <span className="astra-mono" style={{ fontSize: 12, color: "var(--muted)" }}>
                  {subtitle}
                </span>
              )}
            </div>
            <button type="button" className={s.closeBtn} onClick={onClose} aria-label="Close">
              <Close size={16} />
            </button>
          </div>
        )}
        {bare ? children : <div className={s.body}>{children}</div>}
        {footer && <div className={s.foot}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
}
