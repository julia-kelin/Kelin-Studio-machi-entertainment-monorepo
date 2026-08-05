"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { Check, ChevronDown, type AppIcon } from "./Icons";
import s from "./NavSelectPill.module.css";

export interface NavSelectOption<T extends string> {
  value: T;
  label: string;
  triggerLabel: string;
}

interface NavSelectPillProps<T extends string> {
  ariaLabel: string;
  value: T;
  options: readonly NavSelectOption<T>[];
  onChange: (value: T) => void;
  leadingIcon?: AppIcon;
  fullWidth?: boolean;
}

/**
 * Shared navigation selector with menu-button keyboard behaviour.
 * Arrow keys, Home/End, Enter/Space, Escape and Tab all follow the WAI-ARIA
 * menu-button interaction pattern.
 */
export function NavSelectPill<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
  leadingIcon: LeadingIcon,
  fullWidth = false,
}: NavSelectPillProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const focusIndexRef = useRef(0);
  const menuId = useId();
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      optionRefs.current[focusIndexRef.current]?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, []);

  const openAt = (index: number) => {
    focusIndexRef.current = index;
    setOpen(true);
  };

  const choose = (next: T) => {
    onChange(next);
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAt(selectedIndex);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAt(options.length - 1);
    }
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const activeIndex = optionRefs.current.findIndex((node) => node === document.activeElement);
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") nextIndex = (activeIndex + 1) % options.length;
    if (event.key === "ArrowUp") nextIndex = (activeIndex - 1 + options.length) % options.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = options.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      optionRefs.current[nextIndex]?.focus();
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className={[s.root, fullWidth ? s.fullWidth : ""].join(" ")}
      data-open={open || undefined}
    >
      <button
        ref={triggerRef}
        type="button"
        className={s.trigger}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          focusIndexRef.current = selectedIndex;
          setOpen((current) => !current);
        }}
        onKeyDown={onTriggerKeyDown}
      >
        {LeadingIcon && <LeadingIcon className={s.leadingIcon} size={16} weight="bold" />}
        <span className={s.triggerLabel}>{selected.triggerLabel}</span>
        <ChevronDown className={s.chevron} size={14} weight="bold" />
      </button>

      {open && (
        <div
          id={menuId}
          className={s.menu}
          role="menu"
          aria-label={ariaLabel}
          onKeyDown={onMenuKeyDown}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                className={[s.option, isSelected ? s.optionSelected : ""].join(" ")}
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => choose(option.value)}
              >
                <span>{option.label}</span>
                <span className={s.optionMeta}>
                  <span>{option.triggerLabel}</span>
                  {isSelected && <Check size={15} weight="bold" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
