import { chromium } from "playwright-core";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const EXEC = path.join(
  os.homedir(),
  "Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
);
const OUT = process.argv[2] ?? "/tmp/shots";
const BASE = "http://localhost:3000";
const pages = ["/", "/about", "/livery", "/riding", "/homestead", "/events", "/gallery", "/contact"];

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EXEC });

const errors = [];

for (const [label, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["mobile", { width: 390, height: 844 }],
]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${label} ${page.url()} :: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`${label} ${page.url()} :: ${e.message}`));

  for (const route of pages) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    // Walk the page so every scroll-triggered reveal fires, then settle at the top.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 500));
    });
    await page.waitForTimeout(900);
    const name = route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
    await page.screenshot({ path: path.join(OUT, `${label}-${name}.png`), fullPage: true });
  }
  await context.close();
}

await browser.close();
console.log(errors.length ? errors.join("\n") : "no console errors");
