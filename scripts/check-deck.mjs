import { chromium } from "file:///home/rukayl/Documents/appli.eap-main%20(2)/appli.eap-main/node_modules/playwright/index.mjs";

const base = process.env.DECK_BASE || "http://127.0.0.1:4175";
const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"]
});

const results = [];
for (const viewport of [{ width: 1920, height: 1080 }, { width: 1366, height: 768 }]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  const external = [];
  const failed = [];
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (!request.url().startsWith(base)) external.push(request.url());
  });
  page.on("response", response => {
    if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(`${base}/index.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.__campusversePresentation.skipIntro());
  await page.evaluate(() => {
    document.querySelectorAll("img[loading='lazy']").forEach(image => {
      image.loading = "eager";
    });
  });
  await page.waitForTimeout(1800);

  const metrics = await page.evaluate(() => {
    const deck = document.querySelector(".deck");
    const point = document.querySelector(".point");
    const cardBody = document.querySelector(".card-body");
    const lead = document.querySelector(".lead");
    const images = [...document.querySelectorAll(".app-shot-preview img")];
    return {
      sections: document.querySelectorAll(".section").length,
      indexButtons: document.querySelectorAll(".side-index .index-button").length,
      bodyFont: getComputedStyle(document.querySelector(".point")).fontSize,
      pointFont: point && getComputedStyle(point).fontSize,
      cardFont: cardBody && getComputedStyle(cardBody).fontSize,
      leadFont: lead && getComputedStyle(lead).fontSize,
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      scrollHeight: document.documentElement.scrollHeight,
      screenshots: images.length,
      brokenScreenshots: images.filter(image => !image.complete || image.naturalWidth === 0).length,
      deckWidth: deck?.getBoundingClientRect().width
    };
  });

  await page.screenshot({ path: `/tmp/opencode/deck-${viewport.width}-opening.png` });
  await page.evaluate(() => window.__campusversePresentation.goTo(19));
  await page.waitForTimeout(700);
  const afterGoTo = await page.evaluate(() => ({
    active: window.__campusversePresentation.getActive(),
    stage: window.__campusversePresentation.getStageState()
  }));
  await page.screenshot({ path: `/tmp/opencode/deck-${viewport.width}-tour.png` });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const afterKey = await page.evaluate(() => window.__campusversePresentation.getActive());

  results.push({ viewport, errors, failed, external: [...new Set(external)], metrics, afterGoTo: {
    active: afterGoTo.active,
    activeIndex: afterGoTo.stage.activeIndex,
    localProgress: afterGoTo.stage.localProgress
  }, afterKey, navigationConsistent: afterGoTo.active.index === 19 && afterGoTo.stage.activeIndex === 19 && afterKey.index === 20 });
  await context.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
