import { chromium } from "playwright-core";
import os from "node:os";
import path from "node:path";

const EXEC = path.join(
  os.homedir(),
  "Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
);
const BASE = "http://localhost:3000";
const routes = ["/", "/about", "/livery", "/riding", "/homestead", "/events", "/gallery", "/contact"];
const widths = [320, 360, 390, 414, 480, 640, 768, 1024, 1280, 1440, 1920];

const browser = await chromium.launch({ executablePath: EXEC });
const findings = [];

for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();

  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);

    const report = await page.evaluate(() => {
      const docWidth = document.documentElement.clientWidth;
      const overflow = document.documentElement.scrollWidth - docWidth;

      // Elements that stick out past the viewport (ignoring intentional
      // horizontal scrollers, which clip their own overflow).
      const offenders = [];
      for (const el of document.querySelectorAll("body *")) {
        const style = getComputedStyle(el);
        if (style.position === "fixed" || style.display === "none") continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0) continue;
        if (rect.right > docWidth + 1 || rect.left < -1) {
          let clipped = false;
          for (let p = el.parentElement; p; p = p.parentElement) {
            const ps = getComputedStyle(p);
            if (ps.overflowX === "hidden" || ps.overflowX === "auto" || ps.overflowX === "scroll") {
              clipped = true;
              break;
            }
          }
          if (!clipped) {
            offenders.push(
              `${el.tagName.toLowerCase()}.${(el.className || "").toString().split(" ").slice(0, 3).join(".")} ` +
                `[${Math.round(rect.left)}..${Math.round(rect.right)}]`,
            );
          }
        }
      }

      // Anything the finger can't reliably hit.
      const smallTargets = [];
      for (const el of document.querySelectorAll("a, button, select, input, textarea")) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        // sr-only helpers (the skip link) are 1px until focused — not real targets.
        if (el.classList.contains("sr-only") || rect.height < 2) continue;
        if (rect.height < 32 && el.offsetParent !== null) {
          smallTargets.push(`${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 24)}" h=${Math.round(rect.height)}`);
        }
      }

      return { overflow, offenders: offenders.slice(0, 6), smallTargets: smallTargets.slice(0, 4) };
    });

    if (report.overflow > 0 || report.offenders.length) {
      findings.push(`${width}px ${route} — overflow ${report.overflow}px :: ${report.offenders.join(" | ")}`);
    }
    if (width <= 480 && report.smallTargets.length) {
      findings.push(`${width}px ${route} — small tap targets :: ${report.smallTargets.join(" | ")}`);
    }
  }

  await ctx.close();
}

await browser.close();
console.log(findings.length ? findings.join("\n") : "no responsive issues found");
