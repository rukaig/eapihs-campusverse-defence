import "./styles.css";
import Lenis from "lenis";
import content from "./content.js";
import { escapeHtml } from "./ui/dom.js";
import { initControls } from "./ui/controls.js";

const { ui, sections } = content;
const reduced = true;
document.documentElement.dataset.motion = "reduced";

const lenis = new Lenis({
  autoRaf: true,
  smoothWheel: false,
  duration: 0,
  allowNestedScroll: true,
  prevent: node => Boolean(node.closest?.(".side-index"))
});

const app = document.getElementById("app");
app.innerHTML = "";

const skipLink = document.createElement("a");
skipLink.className = "skip-link";
skipLink.href = "#section-title";
skipLink.textContent = ui.skipLink;

const brand = document.createElement("div");
brand.className = "chrome brand";
brand.innerHTML = `
  <span class="brand-name">${escapeHtml(ui.brandShort)}</span>
  <span class="brand-sub">${escapeHtml(ui.editionTagline)}</span>
`;

const actions = document.createElement("div");
actions.className = "chrome chrome-actions";
actions.innerHTML = `
  <a class="chrome-button" href="./presenter/">${escapeHtml(ui.presenterButton)}</a>
  <button class="chrome-button" type="button" data-open-help aria-label="${escapeHtml(ui.helpTitle)}">?</button>
`;

const sideIndex = document.createElement("nav");
sideIndex.className = "side-index chrome";
sideIndex.setAttribute("aria-label", ui.sectionIndexLabel);
sideIndex.innerHTML = `
  <p class="side-index-label">${escapeHtml(ui.sectionIndexLabel)}</p>
  ${sections.map((section, index) => `
    <button class="index-button" type="button" data-index="${index}" aria-current="${index === 0 ? "true" : "false"}">
      <span class="numeral">${escapeHtml(section.numeral)}</span>
      <span class="index-name">${escapeHtml(section.title)}</span>
    </button>
  `).join("")}
`;

const deck = document.createElement("main");
deck.className = "deck";
deck.id = "deck";

const progress = document.createElement("div");
progress.className = "progress chrome";
progress.setAttribute("role", "progressbar");
progress.setAttribute("aria-label", ui.progressLabel);
progress.setAttribute("aria-valuemin", "0");
progress.setAttribute("aria-valuemax", String(Math.max(0, sections.length - 1)));
progress.setAttribute("aria-valuenow", "0");
progress.innerHTML = `
  <span class="progress-track"><span class="progress-fill"></span></span>
  <span class="progress-count">01 / ${String(sections.length).padStart(2, "0")}</span>
`;

function renderSection(section, index) {
  const points = Array.isArray(section.points) ? section.points : [];
  return `
  <section class="section" id="section-${escapeHtml(section.id)}" data-section-index="${index}">
    <div class="section-inner">
      <p class="eyebrow">${escapeHtml(section.eyebrow || "")}</p>
      <div class="heading-row">
        <h2 class="title">${escapeHtml(section.title)}</h2>
        ${section.tagline ? `<p class="tagline">${escapeHtml(section.tagline)}</p>` : ""}
      </div>
      ${points.length ? `
        <ul class="points">
          ${points.map(point => `<li class="point">${escapeHtml(point)}</li>`).join("")}
        </ul>
      ` : ""}
    </div>
  </section>`;
}

deck.innerHTML = sections.map(renderSection).join("");

const help = document.createElement("div");
help.className = "overlay";
help.id = "overlay-help";
help.setAttribute("role", "dialog");
help.setAttribute("aria-modal", "true");
help.setAttribute("aria-label", ui.helpTitle);
help.innerHTML = `
  <div class="overlay-panel">
    <div class="overlay-head">
      <h2 class="overlay-title">${escapeHtml(ui.helpTitle)}</h2>
      <button class="overlay-close" type="button" data-close-help aria-label="${escapeHtml(ui.close)}">×</button>
    </div>
    <div class="overlay-body">
      <ul class="notes-list">${ui.helpLines.map(line => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
    </div>
  </div>
`;

app.append(skipLink, brand, actions, sideIndex, deck, progress, help);
document.title = `${sections[0].title} — Defense`;

const sectionElements = [...deck.querySelectorAll(".section")];
const progressFill = progress.querySelector(".progress-fill");
const progressCount = progress.querySelector(".progress-count");
let activeIndex = 0;

function openHelp() { help.classList.add("is-open"); help.querySelector(".overlay-close").focus(); }
function closeHelp() { help.classList.remove("is-open"); }
function closeAll() { closeHelp(); }
function isOpen() { return help.classList.contains("is-open"); }

actions.querySelector("[data-open-help]").addEventListener("click", openHelp);
help.querySelector("[data-close-help]").addEventListener("click", closeHelp);
help.addEventListener("click", e => { if (e.target === help) closeHelp(); });

function updateProgress() {
  const max = Math.max(1, sections.length - 1);
  const ratio = activeIndex / max;
  progressFill.style.transform = `scaleX(${ratio})`;
  progressCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(sections.length).padStart(2, "0")}`;
  progress.setAttribute("aria-valuenow", String(activeIndex));
}

function setActive(index) {
  if (index < 0 || index >= sections.length) return;
  activeIndex = index;
  sideIndex.querySelectorAll("[data-index]").forEach(btn => {
    btn.setAttribute("aria-current", String(Number(btn.dataset.index) === index));
  });
  updateProgress();
}

function goTo(index) {
  if (index < 0 || index >= sections.length) return;
  closeAll();
  sectionElements[index].scrollIntoView({ behavior: "auto", block: "start" });
  setActive(index);
}

sideIndex.querySelectorAll("[data-index]").forEach(btn => {
  btn.addEventListener("click", () => goTo(Number(btn.dataset.index)));
});

const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  const idx = Number(visible.target.dataset.sectionIndex);
  if (!Number.isNaN(idx)) setActive(idx);
}, { threshold: [0.45, 0.6, 0.75] });
sectionElements.forEach(el => observer.observe(el));

initControls({
  getIndex: () => activeIndex,
  count: sections.length,
  goTo,
  overlays: { open: name => { if (name === "help") openHelp(); }, close: closeHelp, closeAll, isOpen },
  onToggleHold: () => {},
  onToggleLowGraphics: () => {}
});

updateProgress();

window.__campusversePresentation = {
  goTo,
  getActive: () => ({ index: activeIndex, section: sections[activeIndex].id }),
  getActiveTheme,
  sectionCount: sections.length
};
