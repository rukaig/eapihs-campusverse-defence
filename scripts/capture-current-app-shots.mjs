import { chromium } from "file:///home/rukayl/Documents/appli.eap-main%20(2)/appli.eap-main/node_modules/playwright/index.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = fileURLToPath(new URL("../public/app-shots-current/", import.meta.url));
await mkdir(outDir, { recursive: true });

const targets = [
  ["portal", "eap-portal.html"],
  ["today", "index.html?demo=1"],
  ["library", "library.html?demo=1"],
  ["article", "article.html?id=retrieval-beats-rereading&demo=1"],
  ["solver", "solver.html?demo=1"],
  ["emergency", "emergency.html?demo=1"],
  ["strands", "strands.html?demo=1"],
  ["arcade", "arcade.html?demo=1"],
  ["chess", "games/chess.html?demo=1"],
  ["canteen-crew", "games/canteen-crew.html?demo=1"],
  ["css-atelier", "games/css.html?demo=1"],
  ["word", "games/word.html?demo=1"],
  ["equation", "games/equation.html?demo=1"],
  ["mystery", "games/mystery.html?demo=1"],
  ["pattern", "games/pattern.html?demo=1"],
  ["memory", "games/memory.html?demo=1"],
  ["focus", "games/focus.html?demo=1"],
  ["code", "games/code.html?demo=1"],
  ["cortex-run", "games/cortex-run.html?demo=1"],
  ["planner", "planner.html?demo=1"],
  ["groups", "groups.html?demo=1"],
  ["group-chat", "group-chat.html?demo=1"],
  ["calculator", "calculator.html?demo=1"],
  ["companions", "companions.html?demo=1"],
  ["assistant", "assistant.html?demo=1"],
  ["references", "references.html?demo=1"],
  ["profile", "profile.html?demo=1"],
  ["install", "install.html?demo=1"],
  ["admin-portal", "admin-portal.html"],
  ["records-lab", "records-lab.html?code=LAB-2026-DEMO"]
];

const browser = await chromium.launch({
  headless: true,
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"]
});
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1,
  serviceWorkers: "block"
});
const report = [];

for (const [name, route] of targets) {
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    await page.goto(`http://127.0.0.1:4174/${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.screenshot({ path: join(outDir, `${name}-1280.png`) });
    report.push({ name, route, title: await page.title(), errors });
  } catch (error) {
    report.push({ name, route, error: String(error), errors });
  }
  await page.close();
}

await writeFile(join(outDir, "manifest.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ captured: report.length, withErrors: report.filter((item) => item.errors?.length).length }, null, 2));
await browser.close();
