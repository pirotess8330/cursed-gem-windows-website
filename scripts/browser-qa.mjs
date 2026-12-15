import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const siteBase =
  (process.env.QA_ORIGIN || "http://localhost:4321") +
  (process.env.BASE_PATH || "/");
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}),
    headless: true,
    args: ["--no-sandbox"],
  });
  const report = { pages: [], interactions: [], errors: [] };
  const out = process.env.QA_OUTPUT || "artifacts/browser";
  fs.mkdirSync(out, { recursive: true });
  for (const width of [320, 390, 768, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 960 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    for (const route of [
      "",
      "chapels/",
      "chapels/obsidian-organum/",
      "grand-restorations/",
      "customization/",
      "gallery/",
      "gameplay/",
      "support/",
    ]) {
      const response = await page.goto(siteBase + route);
      if (response.status() !== 200)
        throw new Error("Unexpected HTTP " + response.status() + " " + route);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      const broken = await page
        .locator("img")
        .evaluateAll((imgs) =>
          imgs
            .filter(
              (x) =>
                x.getAttribute("src") && x.complete && x.naturalWidth === 0,
            )
            .map((x) => x.src),
        );
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      report.pages.push({
        width,
        route,
        overflow,
        broken,
        violations: result.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      });
      if (
        (width === 1440 || width === 390) &&
        [
          "",
          "chapels/",
          "chapels/obsidian-organum/",
          "grand-restorations/",
          "customization/",
        ].includes(route)
      )
        await page.screenshot({
          path:
            out +
            "/" +
            (route.replaceAll("/", "-") || "home") +
            "-" +
            width +
            ".jpg",
          type:"jpeg",quality:90,
          fullPage: true,
        });
    }
    if (width === 390) {
      await page.goto(siteBase);
      assert(await page.locator(".download-strip").isHidden(), "No dock over hero download");
      await page.locator(".mobile-nav summary").click();
      await page.waitForTimeout(50);
      assert(await page.locator("main").evaluate(e=>e.inert), "Menu background must be inert");
      await page.keyboard.press("Escape");
      await page.waitForTimeout(50);
      assert.equal(await page.locator(".mobile-nav[open]").count(),0);
      assert.equal(await page.locator(".mobile-nav summary:focus").count(),1);
      await page.locator(".mobile-nav summary").click();
      report.interactions.push({
        mobileMenu: await page.locator(".mobile-nav nav").isVisible(),
      });
      await page
        .locator(".mobile-nav a")
        .filter({ hasText: "Gameplay", exact: true })
        .click();
      report.interactions.push({
        mobileNavigation: new URL(page.url()).pathname.endsWith("/gameplay/") && new URL(page.url()).searchParams.get("chapel") === "moonlit-cathedral",
      });
    }
    if (width === 390) {
      await page.goto(siteBase);
      for (const button of await page.locator("[data-chapel-choice]").all()) {
        await button.click();
        assert.equal(await page.locator("[data-journey-title]").textContent(), await button.getAttribute("data-name"));
        await page.locator(".journey-window img").evaluate(i=>i.decode());
        assert.equal(await button.getAttribute("aria-pressed"), "true");
      }
      report.interactions.push({ nineThemedChapelSelections: true, menuEscapeAndInert: true });
      await page.goto(siteBase + "grand-restorations/");
      const realRange = page
        .locator("[data-comparison] input[type=range]")
        .first();
      if (await realRange.count()) {
        await realRange.fill("100");
        await realRange.dispatchEvent("input");
        assert.equal(await realRange.inputValue(), "100");
        await realRange.focus();
        await page.keyboard.press("ArrowLeft");
        assert.equal(await realRange.inputValue(), "99");
        report.interactions.push({ authenticRestorationKeyboard: true });
      }
      await page.goto(siteBase + "customization/");
      const gemSelect = page.locator('select[data-layer="gemstone"]');
      const frameSelect = page.locator('select[data-layer="frame"]');
      if (await gemSelect.count()) {
        const gc = await gemSelect.locator("option").count();
        const fc = await frameSelect.locator("option").count();
        for (let g = 0; g < gc; g++)
          for (let f = 0; f < fc; f++) {
            await gemSelect.selectOption({ index: g });
            await frameSelect.selectOption({ index: f });
            assert(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
              "Preview combination overflow",
            );
          }
        report.interactions.push({ authenticPreviewCombinations: gc * fc });
        await page
          .locator("[data-customization]")
          .screenshot({ path: out + "/look-preview-moonlit-390.jpg",type:"jpeg",quality:90 });
      }
    }
    if (width === 1440) {
      await page.goto(siteBase + "gallery/");
      await page.locator('[data-filter="Stained glass"]').click();
      const visible = await page.locator("[data-category]:visible").count();
      await page.locator("[data-lightbox]:visible").first().click();
      report.interactions.push({
        filterCount: visible,
        dialogOpen: await page.locator("dialog.lightbox").isVisible(),
      });
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Escape");
      report.interactions.push({
        escapeClosed: !(await page.locator("dialog.lightbox").isVisible()),
        focusReturned:
          (await page.locator("[data-lightbox]:focus").count()) === 1,
      });
      await page.locator('[data-filter="Videos"]').click();
      report.interactions.push({
        videoFilter:
          (await page.locator('[data-category="Videos"]:visible').count()) >
            0 || (await page.locator("[data-gallery-empty]").isVisible()),
      });
      const nativeVideo = page
        .locator('[data-category="Videos"]:visible video')
        .first();
      if (await nativeVideo.count()) {
        await nativeVideo.evaluate((video) => {
          if (!(video instanceof HTMLVideoElement))
            throw new Error("Expected a video element");
          return video.play();
        });
        await page.waitForFunction(() => {
          const video = document.querySelector(
            '[data-category="Videos"] video',
          );
          return video && video.currentTime > 0.1;
        });
        await nativeVideo.evaluate((video) => {
          if (video instanceof HTMLVideoElement) video.pause();
        });
        report.interactions.push({ nativeDeliveredVideoPlayback: true });
      }
    }
    await context.close();
  }
  const fixtureContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const fixture = await fixtureContext.newPage();
  const shipped = fs.readFileSync("dist/index.html", "utf8");
  const modules = [
    ...shipped.matchAll(/<script type="module">([\s\S]*?)<\/script>/g),
  ].map((m) => m[1]);
  // Astro externalizes the same module once it exceeds its inline budget.
  for (const match of shipped.matchAll(/<script type="module" src="([^"]+)"/g)) {
    const name = match[1].split("/").at(-1);
    modules.push(fs.readFileSync("dist/_astro/" + name, "utf8"));
  }
  assert(modules.length, "Shipped browser module missing");
  await fixture.setContent(
    `<main><div data-comparison><div class="comparison-after"></div><label>Test reveal<input type="range" min="0" max="100" value="50" aria-label="Test reveal"></label></div><div data-customization><select data-layer="gemstone" aria-label="Test gemstone"><option data-src="a.webp">A</option><option data-src="b.webp">B</option></select><img data-layer="gemstone" alt="Test component"/></div></main>`,
  );
  for (const content of modules)
    await fixture.addScriptTag({ type: "module", content });
  const range = fixture.locator("input[type=range]");
  const rangeBox = await range.boundingBox();
  await range.tap({
    position: { x: rangeBox.width * 0.25, y: rangeBox.height / 2 },
  });
  assert(
    Number(await range.inputValue()) > 10 &&
      Number(await range.inputValue()) < 40,
  );
  await range.fill("75");
  await range.dispatchEvent("input");
  assert.equal(
    await fixture
      .locator(".comparison-after")
      .evaluate((e) => e.style.clipPath),
    "inset(0px 25% 0px 0px)",
  );
  await range.focus();
  await fixture.keyboard.press("ArrowRight");
  assert.equal(await range.inputValue(), "76");
  await fixture.locator("select").selectOption({ label: "B" });
  assert.equal(await fixture.locator("img").getAttribute("src"), "b.webp");
  report.interactions.push({
    comparisonFixtureTouch: true,
    comparisonFixtureKeyboard: true,
    customizationFixtureSelection: true,
  });
  await fixtureContext.close();
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJs.newPage();
  await staticPage.goto(siteBase + "chapels/");
  assert.equal(await staticPage.locator(".chapel-card").count(), 9);
  report.interactions.push({ nineChapelsWithoutJavaScript: true });
  await noJs.close();
  fs.writeFileSync(out + "/qa.json", JSON.stringify(report, null, 2));
  for (const result of report.interactions)
    for (const value of Object.values(result))
      assert(
        value === true || (typeof value === "number" && value > 0),
        "Interaction assertion failed: "+JSON.stringify(result),
      );
  await browser.close();
  fs.writeFileSync(out + "/qa.json", JSON.stringify(report, null, 2));
  assert.equal(
    report.pages.filter(
      (p) => p.overflow || p.broken.length || p.violations.length,
    ).length,
    0,
    "Browser layout/accessibility failures",
  );
  assert.equal(report.errors.length, 0, "Browser errors");
  console.log(
    JSON.stringify(
      {
        tested: report.pages.length,
        failures: report.pages.filter(
          (p) => p.overflow || p.broken.length || p.violations.length,
        ),
        interactions: report.interactions,
        errors: report.errors,
      },
      null,
      2,
    ),
  );
})();
