"use client";

import { useEffect } from "react";
import { translateText, type Language } from "@/lib/i18n";

const ATTRIBUTES = ["aria-label", "placeholder", "title", "alt", "content"] as const;
const textEnglish = new WeakMap<Text, string>();
const attrEnglish = new WeakMap<Element, Map<string, string>>();

function isIgnored(node: Node): boolean {
  const parent = node.parentElement;
  return !!parent?.closest("script, style, noscript, [data-no-localize]");
}

function localizeText(node: Text, language: Language, restoring = false) {
  if (isIgnored(node) || !node.nodeValue?.trim()) return;
  const current = node.nodeValue;
  const previousEnglish = textEnglish.get(node);

  if (!previousEnglish) {
    textEnglish.set(node, current);
  } else if (!restoring && language === "en" && current !== previousEnglish) {
    textEnglish.set(node, current);
  } else if (!restoring && language === "zh") {
    const previousChinese = translateText(previousEnglish, "zh");
    if (current !== previousEnglish && current !== previousChinese) textEnglish.set(node, current);
  }

  const english = textEnglish.get(node) ?? current;
  const next = language === "en" ? english : translateText(english, "zh");

  // Options without an explicit value derive their value from their label.
  // Pin the English value before translating the visible label so filters,
  // city selection and categories keep their original application semantics.
  const option = node.parentElement;
  if (option instanceof HTMLOptionElement && !option.hasAttribute("value")) {
    option.setAttribute("value", english.trim());
  }

  if (node.nodeValue !== next) node.nodeValue = next;
}

function localizeAttributes(element: Element, language: Language, restoring = false) {
  let stored = attrEnglish.get(element);
  if (!stored) {
    stored = new Map();
    attrEnglish.set(element, stored);
  }

  for (const attribute of ATTRIBUTES) {
    const current = element.getAttribute(attribute);
    if (!current) continue;
    const previousEnglish = stored.get(attribute);
    if (!previousEnglish) stored.set(attribute, current);
    else if (!restoring && language === "en" && current !== previousEnglish) stored.set(attribute, current);
    else if (!restoring && language === "zh") {
      const previousChinese = translateText(previousEnglish, "zh");
      if (current !== previousEnglish && current !== previousChinese) stored.set(attribute, current);
    }
    const english = stored.get(attribute) ?? current;
    const next = language === "en" ? english : translateText(english, "zh");
    if (current !== next) element.setAttribute(attribute, next);
  }
}

function localizeTree(root: Node, language: Language, restoring = false) {
  if (root instanceof Text) localizeText(root, language, restoring);
  if (root instanceof Element) localizeAttributes(root, language, restoring);

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (node instanceof Text) localizeText(node, language, restoring);
    else if (node instanceof Element) localizeAttributes(node, language, restoring);
    node = walker.nextNode();
  }
}

export function DocumentLocalizer({ language }: { language: Language }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language === "zh" ? "zh-CN" : "en-SG";
    localizeTree(root, language, true);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          localizeText(mutation.target as Text, language);
        } else if (mutation.type === "attributes") {
          localizeAttributes(mutation.target as Element, language);
        } else {
          mutation.addedNodes.forEach((node) => localizeTree(node, language));
        }
      }
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRIBUTES],
    });
    return () => observer.disconnect();
  }, [language]);

  return null;
}
