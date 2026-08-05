import { useState } from "react";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { Globe } from "./Icons";
import { NavSelectPill } from "./NavSelectPill";

const languages = [
  { value: "en", label: "English", triggerLabel: "EN" },
  { value: "zh", label: "简体中文", triggerLabel: "中文" },
] as const;

const currencies = [
  { value: "SGD", label: "SGD", triggerLabel: "SGD" },
  { value: "USD", label: "USD", triggerLabel: "USD" },
] as const;

afterEach(cleanup);

describe("NavSelectPill", () => {
  it("uses the same trigger treatment and Phosphor caret for language and currency", () => {
    render(
      <>
        <NavSelectPill
          ariaLabel="Choose currency"
          value="SGD"
          options={currencies}
          onChange={() => undefined}
        />
        <NavSelectPill
          ariaLabel="Choose language"
          value="en"
          options={languages}
          onChange={() => undefined}
          leadingIcon={Globe}
        />
      </>,
    );

    const currency = screen.getByRole("button", { name: "Choose currency" });
    const language = screen.getByRole("button", { name: "Choose language" });
    const currencyCaret = currency.querySelector("svg:last-child");
    const languageCaret = language.querySelector("svg:last-child");

    expect(currency.className).toBe(language.className);
    expect(currencyCaret?.querySelector("path")?.getAttribute("d")).toBe(
      languageCaret?.querySelector("path")?.getAttribute("d"),
    );
  });

  it("supports arrow-key selection, Escape, and focus restoration", async () => {
    const user = userEvent.setup();

    function ControlledLanguage() {
      const [language, setLanguage] = useState<"en" | "zh">("en");
      return (
        <NavSelectPill
          ariaLabel="Choose language"
          value={language}
          options={languages}
          onChange={setLanguage}
          leadingIcon={Globe}
        />
      );
    }

    render(<ControlledLanguage />);
    const trigger = screen.getByRole("button", { name: "Choose language" });
    trigger.focus();

    await user.keyboard("{ArrowDown}");
    const menu = screen.getByRole("menu", { name: "Choose language" });
    const english = within(menu).getByRole("menuitemradio", { name: /English/ });
    await waitFor(() => expect(document.activeElement).toBe(english));

    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(trigger.textContent).toContain("中文");

    await user.click(trigger);
    const selectedChinese = within(screen.getByRole("menu")).getByRole("menuitemradio", {
      name: /简体中文/,
    });
    await waitFor(() => expect(document.activeElement).toBe(selectedChinese));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
