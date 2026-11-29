import { chromium } from "file:///home/rukayl/Documents/appli.eap-main%20(2)/appli.eap-main/node_modules/playwright/index.mjs";

const base = process.env.DECK_BASE || "http://127.0.0.1:4175";
const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"]
});
const context = await browser.newContext({
  viewport: { width: 1366, height: 768 },
  deviceScaleFactor: 1,
  reducedMotion: "no-preference"
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => {
  if (message.type() === "error") errors.push(message.text());
});

await page.goto(`${base}/index.html`, { waitUntil: "networkidle" });
await page.evaluate(() => window.__campusversePresentation.skipIntro());
await page.waitForTimeout(600);

const initial = await page.evaluate(() => window.__campusversePresentation.getMotionState());
const sectionCount = await page.evaluate(() => document.querySelectorAll(".section").length);

await page.evaluate(() => window.__campusversePresentation.scrollToProgress(0.2));
const samples = [];
for (const delay of [80, 120, 160, 200, 400]) {
  await page.waitForTimeout(delay);
  samples.push(await page.evaluate(() => window.__campusversePresentation.getMotionState().scrollY));
}
await page.waitForTimeout(700);
const settled = await page.evaluate(() => window.__campusversePresentation.getMotionState().scrollY);

const revealSamples = await page.evaluate(async () => {
  const section = document.querySelector('.section[data-section-index="2"]');
  const inner = section.querySelector(".section-inner");
  const read = () => ({
    opacity: Number(getComputedStyle(inner).opacity).toFixed(3),
    transform: getComputedStyle(inner).transform
  });
  const seek = ratio => new Promise(resolve => {
    window.__campusversePresentation.scrollToProgress(ratio);
    window.setTimeout(resolve, 1100);
  });
  const before = await seek(0.004);
  const start = read();
  const during = await seek(0.028);
  const middle = read();
  const after = await seek(0.075);
  return { start, middle, end: read(), before, during, after };
});

const distinctSamples = new Set(samples.map(value => Math.round(value))).size;
const result = {
  initial,
  sectionCount,
  samples,
  settled,
  distinctSamples,
  revealSamples,
  errors,
  checks: {
    motionPreference: initial.reduced === false,
    smoothWheelEnabled: initial.smoothWheel === true,
    scrubTrailsInstalled: initial.scrubTrails >= sectionCount,
    scrollIsGradual: distinctSamples >= 3 && Math.max(...samples) > samples[0],
    scrollSettles: settled > samples[0],
    revealChangesOpacity: new Set([
      revealSamples.start.opacity,
      revealSamples.middle.opacity,
      revealSamples.end.opacity
    ]).size >= 2,
    revealChangesTransform: new Set([
      revealSamples.start.transform,
      revealSamples.middle.transform,
      revealSamples.end.transform
    ]).size >= 2,
    noErrors: errors.length === 0
  }
};

console.log(JSON.stringify(result, null, 2));
await browser.close();
