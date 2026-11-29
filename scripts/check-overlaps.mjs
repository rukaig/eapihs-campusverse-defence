import { chromium } from "file:///home/rukayl/Documents/appli.eap-main%20(2)/appli.eap-main/node_modules/playwright/index.mjs";

const base = process.env.DECK_BASE || "http://127.0.0.1:4175";
const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"]
});

const viewports = [
  { width: 1920, height: 1080 },
  { width: 1366, height: 768 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 }
];

const results = [];
for (const viewport of viewports) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${base}/index.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.__campusversePresentation.skipIntro());
  await page.waitForTimeout(400);

  const findings = [];
  const count = await page.evaluate(() => document.querySelectorAll(".section").length);
  for (let index = 0; index < count; index += 1) {
    await page.evaluate(target => window.__campusversePresentation.goTo(target, { immediate: true }), index);
    await page.waitForTimeout(90);
    const sectionFindings = await page.evaluate(target => {
      const section = document.querySelector(`.section[data-section-index="${target}"]`);
      const inner = section?.querySelector(".section-inner");
      if (!inner) return [];
      const label = element => `${element.tagName.toLowerCase()}.${[...element.classList].join(".") || "plain"}`;
      const box = element => {
        const rect = element.getBoundingClientRect();
        return {
          element,
          name: label(element),
          text: (element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 54),
          left: rect.left,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height
        };
      };
      const visible = element => {
        const style = getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
        return element.getBoundingClientRect().width > 2 && element.getBoundingClientRect().height > 2;
      };
      const items = [...inner.children].filter(visible).map(box);
      const chromeSelectors = [".brand", ".chrome-actions", ".side-index", ".progress", ".status-pill"];
      const chrome = chromeSelectors
        .map(selector => document.querySelector(selector))
        .filter(element => element && visible(element))
        .map(box);
      const all = [...items, ...chrome];
      const collisions = [];
      for (let a = 0; a < all.length; a += 1) {
        for (let b = a + 1; b < all.length; b += 1) {
          const first = all[a];
          const second = all[b];
          if (first.element.contains(second.element) || second.element.contains(first.element)) continue;
          const overlapX = Math.min(first.right, second.right) - Math.max(first.left, second.left);
          const overlapY = Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top);
          if (overlapX > 10 && overlapY > 10) {
            collisions.push({
              first: first.name,
              firstText: first.text,
              second: second.name,
              secondText: second.text,
              overlapX: Math.round(overlapX),
              overlapY: Math.round(overlapY)
            });
          }
        }
      }
      const clipped = items
        .filter(item => item.top < 4 || item.bottom > window.innerHeight - 4 || item.left < 0 || item.right > window.innerWidth)
        .map(item => ({
          name: item.name,
          text: item.text,
          top: Math.round(item.top),
          bottom: Math.round(item.bottom),
          left: Math.round(item.left),
          right: Math.round(item.right)
        }));
      return collisions.length || clipped.length ? [{ index: target, collisions, clipped }] : [];
    }, index);
    findings.push(...sectionFindings);
  }

  results.push({ viewport, findings });
  await context.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
