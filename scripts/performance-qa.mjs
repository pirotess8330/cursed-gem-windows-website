import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({
  ...(process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : {}),
  headless: true,
  args: ["--no-sandbox"],
});
const results = [];
for (const width of process.env.QA_WIDTHS
  ? process.env.QA_WIDTHS.split(",").map(Number)
  : [390, 1440])
  for (const route of [
    "",
    "chapels/obsidian-organum/",
    "gallery/",
    "grand-restorations/",
    "customization/",
  ]) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 100,
      downloadThroughput: 200000,
      uploadThroughput: 100000,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.addInitScript(() => {
      window.__cgwLcp = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__cgwLcp = e.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      window.__cgwCls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.__cgwCls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(
      (process.env.QA_ORIGIN || "http://localhost:4321") +
        (process.env.BASE_PATH || "/cursed-gem-windows-website/") +
        route,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);
    const data = await page.evaluate(() => ({
      lcpMs: Math.round(window.__cgwLcp),
      cls: window.__cgwCls,
      domContentLoadedMs: Math.round(
        performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
      ),
      resourceBytes: performance
        .getEntriesByType("resource")
        .reduce((n, r) => n + r.transferSize, 0),
      imageRequests: performance
        .getEntriesByType("resource")
        .filter((r) => r.initiatorType === "img").length,
    }));
    results.push({ width, route, ...data });
    await context.close();
  }
await browser.close();
fs.mkdirSync(process.env.QA_OUTPUT || "artifacts/browser", { recursive: true });
fs.writeFileSync(
  (process.env.QA_OUTPUT || "artifacts/browser") + "/performance.json",
  JSON.stringify(results, null, 2),
);
console.log(JSON.stringify(results));
