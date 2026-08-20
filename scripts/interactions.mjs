import { chromium } from "playwright-core";
import os from "node:os";
import path from "node:path";

const EXEC = path.join(
  os.homedir(),
  "Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
);
const OUT = "/tmp/shots-ux";
const BASE = "http://localhost:3000";

const browser = await chromium.launch({ executablePath: EXEC });
const log = [];

// 1 — mobile menu opens, navigates, and closes on route change
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /open menu/i }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/mobile-menu.png` });
  await page.locator("#mobile-menu").getByRole("link", { name: "Livery", exact: true }).click();
  await page.waitForURL("**/livery");
  await page.waitForTimeout(800);
  const menuVisible = await page.locator("#mobile-menu").evaluate(
    (el) => getComputedStyle(el).visibility,
  );
  log.push(`mobile nav -> ${new URL(page.url()).pathname} (menu ${menuVisible})`);
  await page.screenshot({ path: `${OUT}/mobile-after-nav.png` });
  await ctx.close();
}

// 2 — desktop dropdown
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.locator("header nav").getByRole("link", { name: "Livery", exact: true }).hover();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/desktop-dropdown.png`, clip: { x: 0, y: 0, width: 1440, height: 460 } });

  // header turns solid after scrolling
  await page.evaluate(() => window.scrollTo(0, 1200));
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop-header-solid.png`, clip: { x: 0, y: 0, width: 1440, height: 200 } });

  // 3 — gallery lightbox + filters
  await page.goto(`${BASE}/gallery`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "The Homestead", exact: true }).click();
  await page.waitForTimeout(500);
  const count = await page.locator("ul li button").count();
  log.push(`gallery filter "The Homestead" -> ${count} items`);
  await page.locator("ul li button").first().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/lightbox.png` });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const counter = await page.locator('[role="dialog"] span').first().textContent();
  log.push(`lightbox after ArrowRight -> ${counter?.trim()}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  log.push(`lightbox closed -> ${(await page.locator('[role="dialog"]').count()) === 0}`);

  // 4 — contact form validation + submit
  await page.goto(`${BASE}/contact?subject=Homestead%20rental`, { waitUntil: "networkidle" });
  const prefilled = await page.locator("#subject").inputValue();
  log.push(`contact prefill -> ${prefilled}`);
  await page.getByRole("button", { name: /send enquiry/i }).click();
  await page.waitForTimeout(900);
  const errorText = await page.locator("form p.text-plum-600").allTextContents();
  log.push(`validation errors -> ${errorText.join(" | ")}`);
  await page.screenshot({ path: `${OUT}/contact-errors.png`, fullPage: true });

  await page.fill("#name", "Jane Bekker");
  await page.fill("#email", "jane@example.com");
  await page.fill("#message", "I am looking for full livery for a 12yo warmblood from March.");
  const [response] = await Promise.all([
    page.waitForResponse((r) => r.url().includes("/api/enquiry")),
    page.getByRole("button", { name: /send enquiry/i }).click(),
  ]);
  log.push(`enquiry POST -> ${response.status()} ${JSON.stringify(await response.json()).slice(0, 90)}`);
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/contact-submitted.png`, fullPage: true });
  await ctx.close();
}

await browser.close();
console.log(log.join("\n"));
