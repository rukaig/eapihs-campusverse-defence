import { chromium } from "file:///home/rukayl/Documents/appli.eap-main%20(2)/appli.eap-main/node_modules/playwright/index.mjs";

const base = process.env.DECK_BASE || "http://127.0.0.1:4175";
const expected = {
  sections: 48,
  indexButtons: 18,
  screenshots: 32,
  portalStops: [
    "tour-portal",
    "tour-portal-admissions",
    "tour-portal-learning",
    "tour-portal-directory",
    "tour-portal-accessibility"
  ]
};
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
    const ids = [...document.querySelectorAll(".section")].map(section => section.id.replace(/^section-/, ""));
    const paperParts = ["contacts", "summary", "background", "objectives", "methodology", "cost", "monitoring", "sustainability"];
    return {
      sections: document.querySelectorAll(".section").length,
      indexButtons: document.querySelectorAll(".side-index .index-button").length,
      reviewerSlides: ids.filter(id => id.startsWith("reviewer-")),
      portalStops: ids.filter(id => id.startsWith("tour-portal")),
      paperPartsUseSummaries: paperParts.every(id => document.querySelector(`#section-${id} .summary-copy`) && !document.querySelector(`#section-${id} .points`)),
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
  await page.evaluate(() => window.__campusversePresentation.goTo(18));
  await page.waitForTimeout(700);
  const afterGoTo = await page.evaluate(() => ({
    active: window.__campusversePresentation.getActive(),
    stage: window.__campusversePresentation.getStageState()
  }));
  await page.screenshot({ path: `/tmp/opencode/deck-${viewport.width}-tour.png` });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const afterKey = await page.evaluate(() => window.__campusversePresentation.getActive());

  await page.evaluate(() => window.__campusversePresentation.goTo(31));
  await page.waitForTimeout(700);
  const portalActive = await page.evaluate(() => window.__campusversePresentation.getActive());
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const afterPortalKey = await page.evaluate(() => window.__campusversePresentation.getActive());

  await page.evaluate(() => window.__campusversePresentation.goTo(35));
  await page.waitForTimeout(700);
  const finalPortalActive = await page.evaluate(() => window.__campusversePresentation.getActive());
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const afterFinalPortalKey = await page.evaluate(() => window.__campusversePresentation.getActive());

  results.push({ viewport, errors, failed, external: [...new Set(external)], metrics, afterGoTo: {
    active: afterGoTo.active,
    activeIndex: afterGoTo.stage.activeIndex,
    localProgress: afterGoTo.stage.localProgress
  }, afterKey,
    portalActive,
    afterPortalKey,
    finalPortalActive,
    afterFinalPortalKey,
    navigationConsistent: afterGoTo.active.index === 18 && afterGoTo.stage.activeIndex === 18 && afterKey.index === 19,
    portalOpensContent: portalActive.index === 31 && portalActive.section === "tour-portal" && afterPortalKey.index === 32 && afterPortalKey.section === "tour-portal-admissions",
    portalClosesTour: finalPortalActive.index === 35 && finalPortalActive.section === "tour-portal-accessibility" && afterFinalPortalKey.index === 36 && afterFinalPortalKey.section === "game-chess",
    structureMatches: metrics.sections === expected.sections && metrics.indexButtons === expected.indexButtons && metrics.screenshots === expected.screenshots,
    paperPartsUseSummaries: metrics.paperPartsUseSummaries,
    reviewerSlidesAbsent: metrics.reviewerSlides.length === 0,
    portalStopsComplete: JSON.stringify(metrics.portalStops) === JSON.stringify(expected.portalStops),
    noBrokenScreenshots: metrics.brokenScreenshots === 0,
    noPageProblems: errors.length === 0 && failed.length === 0 && [...new Set(external)].length === 0 && metrics.overflowX === 0
  });
  const last = results.at(-1);
  last.allChecksPass = [
    last.navigationConsistent,
    last.portalOpensContent,
    last.portalClosesTour,
    last.structureMatches,
    last.paperPartsUseSummaries,
    last.reviewerSlidesAbsent,
    last.portalStopsComplete,
    last.noBrokenScreenshots,
    last.noPageProblems
  ].every(Boolean);
  await context.close();
}

console.log(JSON.stringify(results, null, 2));
if (results.some(result => !result.allChecksPass)) {
  console.error("Deck check failed: one or more structural or runtime checks did not pass.");
  process.exitCode = 1;
}
await browser.close();
