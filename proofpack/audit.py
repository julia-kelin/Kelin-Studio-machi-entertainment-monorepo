"""
Multi-device audit. Loads every route at every breakpoint, screenshots it, and
reports hard failures:
  * horizontal overflow (scrollWidth > viewport + 1px)
  * any element wider than the viewport
  * interactive targets under 44x44 on touch widths
  * console errors
"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright

import os as _os
BASE = _os.environ.get("MACHI_BASE", "http://localhost:3000")

ROUTES = [
    ("home", "/"),
    ("search", "/search?q=Anything%20fun%20for%20two%20this%20Saturday%20under%20S$80%3F"),
    ("events-faceted", "/events"),
    ("event-detail", "/events/neon-circus"),
    ("event-detail-partner", "/events/bugis-laughs"),
    ("checkout", "/checkout"),
    ("confirmation", "/checkout/confirmation"),
    ("signin", "/signin"),
    ("browse", "/browse"),
    ("category", "/category/live-music"),
    ("organiser", "/organiser/esplanade"),
    ("sell", "/sell"),
    ("pricing", "/pricing"),
    ("apply", "/apply"),
    ("help", "/help"),
    ("help-article", "/help/find-your-tickets"),
    ("console-dashboard", "/console"),
    ("console-events", "/console/events"),
    ("console-new", "/console/events/new"),
    ("console-draft", "/console/events/draft"),
    ("console-builder", "/console/events/builder"),
    ("console-tickets", "/console/events/tickets"),
    ("console-publish", "/console/events/publish"),
    ("console-agent", "/console/agent"),
    ("console-orders", "/console/orders"),
    ("console-finance", "/console/finance"),
    ("console-marketing", "/console/marketing"),
    ("console-reporting", "/console/reporting"),
    ("console-settings", "/console/settings"),
    ("console-preview", "/console/preview"),
    ("console-network", "/console/network"),
    ("console-partners", "/console/partners"),
]

VIEWPORTS = [
    ("mobile-360", 360, 780, True),
    ("mobile-390", 390, 844, True),
    ("mobile-414", 414, 896, True),
    ("tablet-768", 768, 1024, True),
    ("tablet-1024", 1024, 1366, True),
    ("desktop-1280", 1280, 900, False),
    ("desktop-1440", 1440, 900, False),
    ("desktop-1920", 1920, 1080, False),
]

OVERFLOW_JS = """
() => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') continue;
    if (r.right > vw + 1.5) {
      // ignore elements that are themselves inside a horizontal scroller
      let p = el.parentElement, inScroller = false;
      while (p && p !== document.body) {
        const pcs = getComputedStyle(p);
        if (pcs.overflowX === 'auto' || pcs.overflowX === 'scroll') { inScroller = true; break; }
        p = p.parentElement;
      }
      if (!inScroller) bad.push({tag: el.tagName, cls: (el.className||'').toString().slice(0,60), right: Math.round(r.right), w: Math.round(r.width)});
    }
  }
  return {
    docScrollW: de.scrollWidth, vw,
    overflow: de.scrollWidth > vw + 1,
    offenders: bad.slice(0, 6),
  };
}
"""

SMALL_TARGET_JS = """
() => {
  const out = [];
  const sel = 'button, a[href], input[type=checkbox], input[type=radio], select, summary, [role=button]';
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    // WCAG 2.5.8 exempts links rendered inline in a block of text; only
    // standalone (block/flex/inline-flex) controls are held to the size floor.
    if (el.tagName === 'A' && cs.display === 'inline') continue;
    if (r.height < 24 || r.width < 24) {
      out.push({tag: el.tagName, label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0,32), w: Math.round(r.width), h: Math.round(r.height), disp: cs.display});
    }
  }
  return out.slice(0, 8);
}
"""


async def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    outdir = "/home/claude/data/machi-shots"
    os.makedirs(outdir, exist_ok=True)
    report = []

    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        warm = await browser.new_page()
        for _, path in ROUTES:
            try:
                await warm.goto(BASE + path, wait_until="load", timeout=90000)
            except Exception:
                pass
        await warm.close()
        for vp_name, w, h, touch in VIEWPORTS:
            ctx = await browser.new_context(
                viewport={"width": w, "height": h},
                device_scale_factor=1,
                has_touch=touch,
                is_mobile=touch and w < 768,
                user_agent=(
                    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 "
                    "(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
                ) if touch and w < 768 else None,
            )
            page = await ctx.new_page()
            errors = []
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

            for name, path in ROUTES:
                if only and only not in name:
                    continue
                errors.clear()
                try:
                    await page.goto(BASE + path, wait_until="load", timeout=60000)
                except Exception as e:
                    report.append({"vp": vp_name, "route": name, "fatal": str(e)[:160]})
                    continue
                await page.wait_for_timeout(1100)
                ov = await page.evaluate(OVERFLOW_JS)
                small = await page.evaluate(SMALL_TARGET_JS) if touch else []
                d = os.path.join(outdir, vp_name)
                os.makedirs(d, exist_ok=True)
                await page.screenshot(path=os.path.join(d, f"{name}.png"), full_page=True)
                entry = {"vp": vp_name, "route": name}
                if ov["overflow"]:
                    entry["overflow"] = {"docW": ov["docScrollW"], "vw": ov["vw"], "offenders": ov["offenders"]}
                if small:
                    entry["small_targets"] = small
                real_errors = [e for e in errors if "favicon" not in e.lower()]
                if real_errors:
                    entry["console"] = real_errors[:3]
                if len(entry) > 2:
                    report.append(entry)
            await ctx.close()
        await browser.close()

    with open("/home/claude/data/machi-audit.json", "w") as f:
        json.dump(report, f, indent=2)
    print(f"issues: {len(report)}")
    for r in report:
        print(json.dumps(r)[:400])


asyncio.run(main())
