import "./styles.css";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import content from "./content.js";
import { escapeHtml } from "./ui/dom.js";
import { renderCards, wireCards } from "./ui/cards.js";
import { renderOverlays, wireOverlays } from "./ui/overlays.js";
import { initControls } from "./ui/controls.js";
import { initTheme, subscribeToTheme, getActiveTheme } from "./themes/theme-manager.js";
import { initScenes } from "./scenes/index.js";

gsap.registerPlugin(ScrollTrigger);

const reduced = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
document.documentElement.dataset.motion = reduced ? "reduced" : "full";

// Smooth wheel and keyboard scrolling is restored with Lenis. GSAP drives the
// RAF loop so scroll-linked stage and text reveals stay in sync with the page.
const lenis = new Lenis({
  autoRaf: false,
  smoothWheel: !reduced,
  duration: 1.05,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.1,
  respectReducedMotion: true,
  allowNestedScroll: true,
  prevent: node => Boolean(node.closest?.(".side-index, .overlay-surface, .presenter-kit"))
});
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

function renderTimelineGroup(label, items, config) {
  return `
    <div class="timeline-group">
      <p class="timeline-group-label">${escapeHtml(label)}</p>
      <ul class="timeline-items">
        ${items.map(item => `
          <li class="timeline-item ${item.state === "done" ? "is-done" : "is-pending"}">
            <span class="timeline-weeks">${escapeHtml(item.weeks)}</span>
            <span class="timeline-title">${escapeHtml(item.title)}</span>
            <span class="timeline-state">${escapeHtml(item.state === "done" ? config.doneLabel : config.pendingLabel)}</span>
          </li>
        `).join("")}
      </ul>
    </div>
  `;
}

function renderSectionExtras(section) {
  const blocks = [];
  if (section.scene?.screenshot) {
    const shot = section.scene.screenshot.startsWith("app-shots-current/")
      ? `${import.meta.env.BASE_URL}${section.scene.screenshot}`
      : `${import.meta.env.BASE_URL}app-shots/${section.scene.screenshot}`;
    blocks.push(`
      <figure class="app-shot-preview" data-app-shot tabindex="0" role="button" aria-pressed="false" aria-label="Enlarge ${escapeHtml(section.title)} interface preview">
        <img src="${escapeHtml(shot)}" alt="${escapeHtml(section.title)} interface preview" width="1280" height="800" loading="lazy" />
        <figcaption><span>${escapeHtml(section.scene.screenNote || "Current app screen")}</span><span class="shot-hint">Click or press Enter to enlarge · Escape to close</span></figcaption>
      </figure>
    `);
  }
  if (section.scene?.generalText) {
    blocks.push(`
      <div class="objective-general">
        <p class="mini-label">${escapeHtml(section.scene.general)}</p>
        <p>${escapeHtml(section.scene.generalText)}</p>
      </div>
    `);
  }
  if (section.objectives) {
    blocks.push(`
      <ol class="objective-list">
        ${section.objectives.map(item => `
          <li class="objective-item">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.line)}</span>
          </li>
        `).join("")}
      </ol>
    `);
  }
  if (section.outputs) {
    blocks.push(`
      <div class="output-shelf">
        <p class="mini-label">${escapeHtml(section.scene.shelfLabel)}</p>
        <ul class="output-list">
          ${section.outputs.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `);
  }
  if (section.timeline) {
    const config = section.scene;
    blocks.push(`
      <div class="timeline-panel">
        <p class="mini-label">${escapeHtml(config.railLabel)}</p>
        <div class="timeline-groups">
          ${renderTimelineGroup(config.preLabel, section.timeline.filter(item => item.group === "pre"), config)}
          ${renderTimelineGroup(config.buildLabel, section.timeline.filter(item => item.group === "build"), config)}
        </div>
      </div>
    `);
  }
  if (section.risks) {
    const config = section.scene;
    blocks.push(`
      <div class="risk-panel">
        <p class="mini-label">${escapeHtml(config.risksTitle)}</p>
        <div class="risk-headings" aria-hidden="true">
          <span>${escapeHtml(config.riskColumn)}</span>
          <span>${escapeHtml(config.solutionColumn)}</span>
        </div>
        <ol class="risk-list">
          ${section.risks.map(item => `
            <li class="risk-pair">
              <span class="risk-text">${escapeHtml(item.risk)}</span>
              <span class="risk-solution">${escapeHtml(item.solution)}</span>
            </li>
          `).join("")}
        </ol>
      </div>
    `);
  }
  if (section.criteria) {
    blocks.push(`
      <div class="criteria-panel">
        <p class="mini-label">${escapeHtml(section.scene.stationCount)}</p>
        <ol class="criteria-list">
          ${section.criteria.map(item => `
            <li class="criteria-station">
              <strong>${escapeHtml(item.station)}</strong>
              <span>${escapeHtml(item.status)}</span>
            </li>
          `).join("")}
        </ol>
      </div>
    `);
  }
  if (section.stillToProve) {
    blocks.push(`
      <div class="still-panel">
        <p class="mini-label">${escapeHtml(section.scene.stillLabel)}</p>
        <ul class="still-list">
          ${section.stillToProve.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `);
  }
  if (section.handover) {
    blocks.push(`
      <div class="handover-panel">
        <p class="mini-label">${escapeHtml(section.scene.handoverLabel)}</p>
        <ul class="handover-list">
          ${section.handover.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `);
  }
  return blocks.join("");
}

const { ui, sections } = content;

const loading = document.createElement("div");
loading.id = "loading-screen";
loading.className = "loading-screen";
loading.innerHTML = `
  <div class="loading-inner">
    <p class="loading-eyebrow">${escapeHtml(ui.brand)}</p>
    <h2 class="loading-title">${escapeHtml(ui.loadingTitle)}</h2>
    <p class="loading-text">${escapeHtml(ui.loadingText)}</p>
    <span class="loading-line"><span></span></span>
  </div>
`;
document.body.prepend(loading);

const intro = document.createElement("div");
intro.id = "intro-veil";
intro.className = "intro-veil";
intro.setAttribute("aria-label", "Opening presentation animation");
intro.innerHTML = `
  <div class="intro-stars" aria-hidden="true"></div>
  <div class="intro-card">
    <p class="intro-eyebrow">${escapeHtml(ui.brand)}</p>
    <h2 class="intro-title">${escapeHtml(sections[0].title)}</h2>
    <p class="intro-tagline">${escapeHtml(sections[0].tagline)}</p>
    <div class="intro-rule" aria-hidden="true"><span></span></div>
    <p class="intro-hint">Scroll, tap or press a key to continue</p>
  </div>
`;
document.body.prepend(intro);
document.body.classList.add("intro-running");
document.documentElement.classList.add("intro-running");

const scrollCue = document.createElement("div");
scrollCue.className = "scroll-cue";
scrollCue.setAttribute("aria-hidden", "true");
scrollCue.textContent = ui.scrollCue;
document.body.appendChild(scrollCue);

let introTimeline = null;

const app = document.getElementById("app");

const skipLink = document.createElement("a");
skipLink.className = "skip-link";
skipLink.href = "#section-opening";
skipLink.textContent = ui.skipLink;
skipLink.addEventListener("click", event => {
  event.preventDefault();
  goTo(activeIndex);
});

const stage = document.createElement("div");
stage.className = "stage";
stage.id = "stage";
stage.setAttribute("aria-hidden", "true");

const brand = document.createElement("div");
brand.className = "chrome brand";
brand.innerHTML = `
  <span class="brand-name brand-name-long">${escapeHtml(ui.brand)}</span>
  <span class="brand-name brand-name-short">${escapeHtml(ui.brandShort)}</span>
  <span class="brand-sub">${escapeHtml(ui.editionTagline)}</span>
`;

const actions = document.createElement("div");
actions.className = "chrome chrome-actions";
actions.innerHTML = `
  <button class="chrome-button" type="button" data-open-theme aria-label="${escapeHtml(ui.themeButton)}">
    <span class="action-long">${escapeHtml(ui.themeButton)}</span><span class="action-short">${escapeHtml(ui.themeButtonShort)}</span>
  </button>
  <button class="chrome-button" type="button" data-toggle-low aria-label="${escapeHtml(ui.lowGraphicsButton)}">
    <span class="action-long">${escapeHtml(ui.lowGraphicsButton)}</span><span class="action-short">${escapeHtml(ui.lowGraphicsButtonShort)}</span>
  </button>
  <a class="chrome-button" href="./presenter/" aria-label="${escapeHtml(ui.presenterButton)}">
    <span class="action-long">${escapeHtml(ui.presenterButton)}</span><span class="action-short">${escapeHtml(ui.presenterButtonShort)}</span>
  </a>
  <button class="chrome-button" type="button" data-open-help aria-label="${escapeHtml(ui.helpButton)}">${escapeHtml(ui.helpButton)}</button>
`;

const sideIndex = document.createElement("nav");
sideIndex.className = "chrome side-index";
sideIndex.setAttribute("aria-label", ui.sectionIndexLabel);
const chapterLabels = ui.chapterLabels || { IX: ui.appTourLabel };
const navEntries = sections.reduce((entries, section, index) => {
  if (!section.chapter) {
    entries.push({ index, numeral: section.numeral, title: section.title });
  } else if (!entries.some(entry => entry.chapter === section.chapter)) {
    const label = chapterLabels[section.chapter] || section.chapter;
    const [numeral, ...titleParts] = label.split(" · ");
    entries.push({
      index,
      chapter: section.chapter,
      numeral,
      title: titleParts.join(" · ") || label
    });
  }
  return entries;
}, []);

const navIndexFor = index => {
  const chapter = sections[index]?.chapter;
  if (!chapter) return index;
  return navEntries.find(entry => entry.chapter === chapter)?.index ?? index;
};

const indexButtons = navEntries.map(entry => `
  <button class="index-button${entry.chapter ? " is-chapter" : ""}" type="button" data-index="${entry.index}" aria-current="false">
    <span class="numeral">${escapeHtml(entry.numeral)}</span>
    <span class="index-name">${escapeHtml(entry.title)}</span>
  </button>
`).join("");
sideIndex.innerHTML = `
  <p class="side-index-label">${escapeHtml(ui.sectionIndexLabel)}</p>
  ${indexButtons}
`;

const deck = document.createElement("main");
deck.className = "deck";

function toggleShot(preview, expanded = !preview.classList.contains("is-expanded")) {
  deck.querySelectorAll("[data-app-shot].is-expanded").forEach(item => {
    if (item !== preview) item.classList.remove("is-expanded");
  });
  preview.classList.toggle("is-expanded", expanded);
  preview.setAttribute("aria-pressed", String(expanded));
  document.body.classList.toggle("shot-open", Boolean(deck.querySelector("[data-app-shot].is-expanded")));
}

deck.addEventListener("click", event => {
  const preview = event.target.closest("[data-app-shot]");
  if (!preview) return;
  toggleShot(preview);
});

deck.addEventListener("keydown", event => {
  const preview = event.target.closest("[data-app-shot]");
  if (!preview || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  toggleShot(preview);
});

window.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const open = deck.querySelector("[data-app-shot].is-expanded");
  if (open) toggleShot(open, false);
});
const denseKeys = ["summary", "objectives", "outputs", "timeline", "risks", "criteria", "stillToProve", "handover"];
const heavyKeys = ["objectives", "outputs", "timeline", "risks", "criteria", "stillToProve", "handover"];

deck.innerHTML = sections.map((section, index) => `
  <section class="section" id="section-${escapeHtml(section.id)}" data-section-index="${index}" data-chapter="${escapeHtml(section.chapter || "")}" data-numeral="${escapeHtml(section.numeral || "")}" data-layout="${section.scene?.screenshot ? "visual" : "document"}" data-density="${!section.scene?.screenshot && denseKeys.some(key => section[key]) ? "dense" : "normal"}" data-summary="${section.summary ? "true" : "false"}" data-summary-heavy="${section.summary && heavyKeys.some(key => section[key]) ? "true" : "false"}" data-summary-solo="${section.summary && !section.cards ? "true" : "false"}">
    <div class="section-inner">
      <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
      <div class="heading-row">
        ${index === 0 ? `<h1 class="title">${escapeHtml(section.title)}</h1>` : `<h2 class="title">${escapeHtml(section.title)}</h2>`}
        <p class="tagline">${escapeHtml(section.tagline)}</p>
      </div>
      ${section.status ? `<p class="status-chip ${escapeHtml(section.status.kind)}">${escapeHtml(section.status.text)}</p>` : ""}
      <p class="lead">${escapeHtml(section.lead)}</p>
      ${section.summary
        ? `<div class="summary-copy">${section.summary.map(line => `<p>${escapeHtml(line)}</p>`).join("")}</div>`
        : `<ul class="points">${(section.points || []).map(point => `<li class="point">${escapeHtml(point)}</li>`).join("")}</ul>`}
      ${renderSectionExtras(section)}
      ${section.cards?.length ? `<div class="cards">${renderCards(section.cards, ui)}</div>` : ""}
    </div>
  </section>
`).join("");

const progress = document.createElement("div");
progress.className = "progress chrome";
progress.setAttribute("role", "progressbar");
progress.setAttribute("aria-label", ui.progressLabel);
progress.setAttribute("aria-valuemin", "0");
progress.setAttribute("aria-valuemax", String(sections.length - 1));
progress.setAttribute("aria-valuenow", "0");
progress.innerHTML = `
  <span class="progress-label">${escapeHtml(ui.progressLabel)}</span>
  <span class="progress-track"><span class="progress-fill"></span></span>
  <span class="progress-count">00 / ${String(sections.length).padStart(2, "0")}</span>
`;

const overlayRoot = document.createElement("div");
overlayRoot.innerHTML = renderOverlays(ui);

const statusPill = document.createElement("div");
statusPill.className = "status-pill";
statusPill.hidden = true;

const suggestion = document.createElement("div");
suggestion.className = "suggestion chrome";
suggestion.id = "low-graphics-suggestion";
suggestion.setAttribute("role", "status");
suggestion.setAttribute("aria-live", "polite");
suggestion.hidden = true;
suggestion.innerHTML = `
  <span class="suggestion-text">${escapeHtml(ui.lowGraphicsSuggestion)}</span>
  <button class="suggestion-button" type="button" data-suggestion-accept>${escapeHtml(ui.lowGraphicsSuggestionAccept)}</button>
  <button class="suggestion-button" type="button" data-suggestion-dismiss>${escapeHtml(ui.lowGraphicsSuggestionDismiss)}</button>
`;

app.append(skipLink, stage, brand, actions, sideIndex, deck, progress, overlayRoot, statusPill, suggestion);
document.title = `${sections[0].title}: ${sections[0].tagline}`;

initTheme();

const overlays = wireOverlays(overlayRoot, ui);
const sectionElements = [...deck.querySelectorAll(".section")];
const sectionsWithElements = sections.map((section, index) => ({ ...section, element: sectionElements[index] }));
sectionElements.forEach((element, index) => wireCards(element, sections[index].cards));

const sceneApi = initScenes(sectionsWithElements, stage, getActiveTheme().palette);
sceneApi.setReducedMotion(reduced);
subscribeToTheme(theme => sceneApi.updateTheme(theme));

let activeIndex = 0;
let scrollRatio = 0;
let holding = false;
let lowGraphics = reduced;
let suggestionDismissed = false;
let fpsWindowStart = 0;
let fpsFrames = 0;
let slowWindows = 0;

const progressFill = progress.querySelector(".progress-fill");
const progressCount = progress.querySelector(".progress-count");

function updateProgress(ratio) {
  const clamped = Math.min(1, Math.max(0, ratio));
  scrollRatio = clamped;
  progressFill.style.transform = `scaleX(${clamped})`;
  const index = Math.min(sections.length - 1, Math.max(0, activeIndex));
  progressCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(sections.length).padStart(2, "0")}`;
  progress.setAttribute("aria-valuenow", String(index));
}

function updateStatus() {
  statusPill.hidden = !holding && !lowGraphics;
  statusPill.textContent = holding ? ui.holdButton : (lowGraphics ? ui.lowGraphicsOn : "");
}

function setActive(index, options = {}) {
  if (index < 0 || index >= sections.length || (index === activeIndex && !options.force)) return;
  activeIndex = index;
  updateProgress(scrollRatio);
  const navIndex = navIndexFor(index);
  sideIndex.querySelectorAll("[data-index]").forEach(button => {
    button.setAttribute("aria-current", String(Number(button.dataset.index) === navIndex));
  });
  overlays.setNotes(sections[index]);
  sceneApi.setActive(index, options);
}

function goTo(index, options = {}) {
  if (index < 0 || index >= sections.length) return;
  if (document.body.classList.contains("intro-running")) skipIntro();
  const immediate = Boolean(options.immediate) || reduced;
  setActive(index, { resetLocal: false, force: true });
  lenis.scrollTo(sectionElements[index], {
    duration: immediate ? 0 : 0.62,
    immediate,
    force: true,
    onComplete: () => {
      ScrollTrigger.update();
      sceneApi.setScrollProgress(index / Math.max(1, sections.length - 1));
      setActive(index, { resetLocal: false, force: true });
    }
  });
  if (immediate) {
    ScrollTrigger.update();
    sceneApi.setScrollProgress(index / Math.max(1, sections.length - 1));
  }
}

sideIndex.querySelectorAll("[data-index]").forEach(button => {
  button.addEventListener("click", () => goTo(Number(button.dataset.index)));
});

actions.querySelector("[data-open-theme]").addEventListener("click", () => overlays.open("theme"));
actions.querySelector("[data-open-help]").addEventListener("click", () => overlays.open("help"));
actions.querySelector("[data-toggle-low]").addEventListener("click", toggleLowGraphics);

function toggleHold() {
  holding = !holding;
  document.body.classList.toggle("hold-scene", holding);
  sceneApi.setHold(holding);
  updateStatus();
}

function toggleLowGraphics() {
  lowGraphics = !lowGraphics;
  document.body.classList.toggle("low-graphics", lowGraphics);
  sceneApi.setLowGraphics(lowGraphics);
  updateStatus();
  if (lowGraphics) hideLowGraphicsSuggestion();
}

function showLowGraphicsSuggestion() {
  if (suggestionDismissed || lowGraphics || reduced || !suggestion.hidden) return;
  suggestion.hidden = false;
  slowWindows = 0;
}

function hideLowGraphicsSuggestion() {
  suggestion.hidden = true;
}

suggestion.querySelector("[data-suggestion-accept]").addEventListener("click", () => {
  hideLowGraphicsSuggestion();
  suggestionDismissed = true;
  if (!lowGraphics) toggleLowGraphics();
});

suggestion.querySelector("[data-suggestion-dismiss]").addEventListener("click", () => {
  hideLowGraphicsSuggestion();
  suggestionDismissed = true;
});

function monitorFrame(now) {
  if (document.hidden) {
    fpsWindowStart = now;
    fpsFrames = 0;
  } else {
    if (!fpsWindowStart) fpsWindowStart = now;
    fpsFrames += 1;
    const elapsed = now - fpsWindowStart;
    if (elapsed >= 2500) {
      const fps = fpsFrames * 1000 / elapsed;
      if (fps > 0 && fps < 45) slowWindows += 1;
      else slowWindows = 0;
      fpsWindowStart = now;
      fpsFrames = 0;
      if (slowWindows >= 2) showLowGraphicsSuggestion();
    }
  }
  requestAnimationFrame(monitorFrame);
}

// Scroll and stage effects stay on by default. The low-graphics prompt is opt-in
// through ?perfcheck=1 so the presentation never silently loses its motion.
if (!reduced && !lowGraphics && new URLSearchParams(window.location.search).has("perfcheck")) {
  requestAnimationFrame(monitorFrame);
}

if (lowGraphics) {
  document.body.classList.add("low-graphics");
  sceneApi.setLowGraphics(true);
}
updateStatus();

window.addEventListener("pointermove", event => {
  sceneApi.setPointer(
    (event.clientX / window.innerWidth) * 2 - 1,
    (event.clientY / window.innerHeight) * 2 - 1
  );
}, { passive: true });

initControls({
  getIndex: () => activeIndex,
  count: sections.length,
  goTo,
  overlays,
  onToggleHold: toggleHold,
  onToggleLowGraphics: toggleLowGraphics
});

ScrollTrigger.create({
  trigger: document.body,
  start: "top top",
  end: "bottom bottom",
  invalidateOnRefresh: true,
  onUpdate: self => updateProgress(self.progress),
  onRefresh: self => updateProgress(self.progress)
});

sectionsWithElements.forEach((section, index) => {
  ScrollTrigger.create({
    trigger: section.element,
    start: "top 55%",
    end: "bottom 45%",
    onEnter: () => setActive(index, { resetLocal: false }),
    onEnterBack: () => setActive(index, { resetLocal: false })
  });

  ScrollTrigger.create({
    trigger: section.element,
    start: "top top",
    end: "bottom bottom",
    invalidateOnRefresh: true,
    onUpdate: self => sceneApi.setSectionProgress(index, self.progress),
    onRefresh: self => sceneApi.setSectionProgress(index, self.progress)
  });

  const inner = section.element.querySelector(".section-inner");
  if (reduced) {
    gsap.set(inner, { opacity: 1, y: 0 });
  } else {
    gsap.timeline({
      scrollTrigger: {
        trigger: section.element,
        start: "top 58%",
        end: "bottom 42%",
        scrub: 0.9,
        invalidateOnRefresh: true
      }
    })
      .fromTo(inner,
        { opacity: 0.12, y: 46 },
        { opacity: 1, y: 0, duration: 0.28, ease: "sine.out" }
      )
      .to(inner, { opacity: 1, y: 0, duration: 0.46 })
      .to(inner,
        { opacity: 0.18, y: -34, duration: 0.26, ease: "sine.in" }
      );
  }
});

overlays.setNotes(sections[0]);
sideIndex.querySelector('[data-index="0"]').setAttribute("aria-current", "true");
document.body.classList.toggle("reduced-motion", reduced);
updateProgress(0);

function finishIntro() {
  if (!document.body.classList.contains("intro-running")) return;
  introTimeline?.kill();
  sceneApi.setIntroProgress(1);
  document.body.classList.remove("intro-running");
  document.documentElement.classList.remove("intro-running");
  intro.classList.add("is-gone");
  window.setTimeout(() => intro.remove(), 1000);
}

function skipIntro() {
  if (!document.body.classList.contains("intro-running")) return;
  finishIntro();
}

function playIntro() {
  if (!intro.isConnected || !document.body.classList.contains("intro-running")) return;
  if (reduced) {
    finishIntro();
    return;
  }
  const card = intro.querySelector(".intro-card");
  const title = intro.querySelector(".intro-title");
  const tagline = intro.querySelector(".intro-tagline");
  const rule = intro.querySelector(".intro-rule span");
  const hint = intro.querySelector(".intro-hint");
  const camera = { value: 0 };

  sceneApi.beginIntro();
  introTimeline = gsap.timeline({ onComplete: finishIntro });
  introTimeline
    .set(intro, { autoAlpha: 1 })
    .fromTo(card,
      { scale: 0.34, y: 70, opacity: 0, filter: "blur(16px)" },
      { scale: 1, y: 0, opacity: 1, filter: "blur(0px)", duration: 1.6, ease: "power3.out" }, 0)
    .fromTo(title, { letterSpacing: "0.32em", opacity: 0 }, { letterSpacing: "0.04em", opacity: 1, duration: 1.8, ease: "power2.out" }, 0.12)
    .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power2.inOut" }, 0.55)
    .fromTo(tagline, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power2.out" }, 0.8)
    .fromTo(hint, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.25)
    .to(camera, {
      value: 1,
      duration: 3.4,
      ease: "power2.inOut",
      onUpdate: () => sceneApi.setIntroProgress(camera.value)
    }, 0)
    .to(card, { scale: 1.06, y: -18, opacity: 0, filter: "blur(10px)", duration: 0.9, ease: "power2.in" }, 3.15)
    .to(intro, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, 3.35);
}

intro.addEventListener("click", skipIntro);
window.addEventListener("wheel", skipIntro, { passive: true, once: true });
window.addEventListener("touchmove", skipIntro, { passive: true, once: true });
window.addEventListener("keydown", event => {
  if (document.body.classList.contains("intro-running")) {
    event.preventDefault();
    event.stopImmediatePropagation();
    skipIntro();
  }
}, true);

function hideLoading() {
  loading.classList.add("is-hidden");
  window.setTimeout(() => loading.remove(), 650);
}

requestAnimationFrame(() => requestAnimationFrame(() => {
  const fonts = document.fonts?.ready || Promise.resolve();
  Promise.race([
    fonts,
    new Promise(resolve => window.setTimeout(resolve, 1400))
  ]).then(() => {
    ScrollTrigger.refresh();
    hideLoading();
    playIntro();
  });
}));

window.addEventListener("beforeunload", () => sceneApi.dispose());

window.__campusversePresentation = {
  goTo,
  skipIntro,
  getActive: () => ({ index: activeIndex, section: sections[activeIndex].id }),
  getActiveTheme,
  getStageState: () => sceneApi.getState(),
  getCharacters: () => sceneApi.getCharacters(),
  getUiState: () => ({
    lowGraphics,
    suggestionVisible: !suggestion.hidden,
    suggestionDismissed,
    skipLinkText: skipLink.textContent
  }),
  showLowGraphicsSuggestion,
  toggleHold,
  toggleLowGraphics,
  getMotionState: () => ({
    reduced,
    smoothWheel: !reduced && lenis.options.smoothWheel,
    scrubTrails: ScrollTrigger.getAll().filter(trigger => Boolean(trigger.vars?.scrub)).length,
    scrollY: Number(window.scrollY.toFixed(1))
  }),
  scrollToProgress(ratio) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    lenis.scrollTo(max * ratio, { duration: reduced ? 0 : 0.7, force: true });
  }
};
