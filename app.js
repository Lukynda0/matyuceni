import { COURSE_META, COURSE_MODULES } from "./data/modules-data.js";
import { TIMELINE_EVENTS, FLASHCARDS, OFFICIAL_MOCK_TEST, PRACTICE_QUESTIONS, REFERENCE_TABLES } from "./data/exam-data.js";
import { MODULE_IMAGES } from "./data/images-data.js";

const STORAGE_KEYS = {
  studied: "bdeaz_studied_v1",
  knownCards: "bdeaz_known_cards_v1",
  reviewCards: "bdeaz_review_cards_v1",
  theme: "bdeaz_theme_v1"
};

const studyLectures = COURSE_MODULES.filter((m) => m.id !== "week-0" && m.id !== "week-6");

const state = {
  view: "overview",
  activeModuleId: "week-1",
  moduleFilter: "all",
  timelineFilter: "all",
  cardFilter: "all",
  cardDeck: [...FLASHCARDS],
  cardIndex: 0,
  cardFlipped: false,
  examTab: "mock", // "mock" | "quiz"
  mockAnswers: {},
  mockChecked: false,
  quizFilter: "all",
  quizQuestions: [...PRACTICE_QUESTIONS],
  quizSelections: {},
  refTab: "monarchs",
  lightboxList: [],
  lightboxIndex: 0,
  studied: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.studied) || "[]")),
  knownCards: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.knownCards) || "[]")),
  reviewCards: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.reviewCards) || "[]"))
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.studied, JSON.stringify([...state.studied]));
  localStorage.setItem(STORAGE_KEYS.knownCards, JSON.stringify([...state.knownCards]));
  localStorage.setItem(STORAGE_KEYS.reviewCards, JSON.stringify([...state.reviewCards]));
  updateProgressUI();
}

function regionBadge(region) {
  if (region === "britain") return `<span class="tag tag-britain">Velká Británie</span>`;
  if (region === "usa") return `<span class="tag tag-usa">USA</span>`;
  return `<span class="tag tag-overview">Info</span>`;
}

function updateProgressUI() {
  const total = studyLectures.length;
  const doneCount = studyLectures.filter((m) => state.studied.has(m.id)).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  $("#progressPct").textContent = `${pct}%`;
  $("#progressFill").style.width = `${pct}%`;
  $("#progressDetail").textContent = `${doneCount} z ${total} přednášek nastudováno`;
  $("#navCardsBadge").textContent = String(FLASHCARDS.length);
  $("#navModuleBadge").textContent = String(COURSE_MODULES.length);
}

function setView(view, opts = {}) {
  state.view = view;
  if (opts.moduleId) state.activeModuleId = opts.moduleId;
  if (opts.examTab) state.examTab = opts.examTab;

  $$(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  closeMobileSidebar();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeMobileSidebar() {
  $("#sidebar").classList.remove("open");
  $("#sidebarBackdrop").classList.add("hidden");
}

function toggleStudied(moduleId) {
  if (state.studied.has(moduleId)) state.studied.delete(moduleId);
  else state.studied.add(moduleId);
  saveState();
  render();
}

/* ---------------- RENDERERS ---------------- */

function renderOverview() {
  const doneCount = studyLectures.filter((m) => state.studied.has(m.id)).length;
  const knownCount = state.knownCards.size;

  const heroImages = [
    ...(MODULE_IMAGES["week-2"] || []).slice(0, 1),
    ...(MODULE_IMAGES["week-3"] || []).slice(3, 4),
    ...(MODULE_IMAGES["week-9"] || []).slice(0, 1),
    ...(MODULE_IMAGES["week-11"] || []).slice(2, 3)
  ].filter(Boolean);

  const cardsHtml = COURSE_MODULES.map((m) => {
    const isDone = state.studied.has(m.id);
    const imgs = MODULE_IMAGES[m.id] || [];
    const cover = imgs[0];
    return `
      <article class="card module-card" data-open-module="${esc(m.id)}">
        ${cover ? `
          <div class="module-thumb-wrap">
            <img class="module-thumb" src="${esc(cover.src)}" alt="${esc(m.title)}" loading="lazy" />
          </div>
        ` : ""}
        <div class="module-card-top">
          <span class="tag tag-overview">${esc(m.weekLabel)} · ${esc(m.date)}</span>
          ${isDone ? `<span class="tag tag-done">✓ Hotovo</span>` : regionBadge(m.region)}
        </div>
        <h3>${esc(m.title)}</h3>
        <p class="muted-small">${esc(m.englishTitle)}</p>
        <p class="muted-small" style="margin-top:auto;">
          ${m.slides.length ? `${m.slides.length} bloků` : "Bez prezentace"} · ${imgs.length ? `${imgs.length} obr.` : `${m.files.length} souborů`}
        </p>
      </article>
    `;
  }).join("");

  return `
    <section class="hero-banner">
      <div class="hero-kicker">${esc(COURSE_META.code)} · ${esc(COURSE_META.faculty)}</div>
      <h1 class="page-title">${esc(COURSE_META.title)}</h1>
      <p class="hero-lead">${esc(COURSE_META.englishTitle)} — kompletní studijní příprava ze všech přednášek, doplňkových textů, obrazových materiálů a cvičného Mock Testu z Moodlu.</p>
      <div class="hero-actions">
        <button class="btn btn-primary" data-go="modules">📚 Studovat přednášky</button>
        <button class="btn btn-secondary" data-go="exam" data-exam-tab="mock">✍️ Spustit Mock Test</button>
        <button class="btn" data-go="flashcards">🗂️ Procvičit kartičky (${FLASHCARDS.length})</button>
        <a class="btn" href="${esc(COURSE_META.syllabusFile)}" download>📥 Stáhnout sylabus (.doc)</a>
      </div>
      ${heroImages.length ? `
        <div class="hero-strip">
          ${heroImages.map((img, i) => `
            <img class="hero-strip-img" src="${esc(img.src)}" alt="${esc(img.caption)}" title="${esc(img.caption)}" data-hero-img="${i}" loading="lazy" />
          `).join("")}
        </div>
      ` : ""}
    </section>

    <div class="grid-2">
      <div class="card">
        <h3 style="font-family:var(--font-serif);margin-top:0;">📋 Podmínky zápočtu a zkoušky</h3>
        <p style="margin:0 0 0.6rem;"><strong>Docházka:</strong> ${esc(COURSE_META.evaluation.attendance)}</p>
        <p style="margin:0 0 0.6rem;"><strong>Zkouška:</strong> ${esc(COURSE_META.evaluation.exam)}</p>
        <p style="margin:0;" class="muted-small">První termín dle sylabu: <strong>${esc(COURSE_META.evaluation.firstTerm)}</strong></p>
      </div>
      <div class="card">
        <h3 style="font-family:var(--font-serif);margin-top:0;">📊 Tvůj přehled přípravy</h3>
        <p style="margin:0 0 0.5rem;">Nastudované přednášky: <strong>${doneCount} / ${studyLectures.length}</strong></p>
        <p style="margin:0 0 0.5rem;">Zvládnuté kartičky: <strong>${knownCount} / ${FLASHCARDS.length}</strong></p>
        <p style="margin:0;" class="muted-small">Všechny poznámky i progres se automaticky ukládají v prohlížeči.</p>
      </div>
    </div>

    <h2 class="section-heading">🗓️ Přehled všech týdnů z Moodlu</h2>
    <div class="grid-3">${cardsHtml}</div>
  `;
}

function renderModules() {
  const filtered = COURSE_MODULES.filter((m) => {
    if (state.moduleFilter === "all") return true;
    return m.region === state.moduleFilter;
  });

  if (!filtered.some((m) => m.id === state.activeModuleId) && filtered.length) {
    state.activeModuleId = filtered[0].id;
  }

  const activeIndex = filtered.findIndex((m) => m.id === state.activeModuleId);
  const mod = filtered[activeIndex] || COURSE_MODULES[0];
  const isStudied = state.studied.has(mod.id);
  const canMark = mod.id !== "week-0" && mod.id !== "week-6";

  const listHtml = filtered.map((m) => {
    const doneMark = state.studied.has(m.id) ? " ✓" : "";
    return `
      <button class="module-list-btn ${m.id === mod.id ? "active" : ""}" data-select-module="${esc(m.id)}">
        <div class="module-list-meta">
          <span>${esc(m.weekLabel)} · ${esc(m.date)}</span>
          <span>${m.region === "britain" ? "🇬🇧" : m.region === "usa" ? "🇺🇸" : "ℹ️"}${doneMark}</span>
        </div>
        <span class="module-list-title">${esc(m.title)}</span>
      </button>
    `;
  }).join("");

  const slidesHtml = mod.slides.length
    ? mod.slides.map((s) => `
        <div class="slide-block">
          <h4>${esc(s.heading)}</h4>
          <ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
      `).join("")
    : `<p class="muted-small">Tento týden neobsahuje žádnou prezentaci.</p>`;

  const termsHtml = mod.keyTerms.length
    ? `
      <h3 class="section-heading">🔑 Klíčové pojmy ke zkoušce (EN)</h3>
      <div class="terms-grid">
        ${mod.keyTerms.map((t) => `
          <div class="term-pill">
            <strong>${esc(t.term)}</strong>
            <span>${esc(t.desc)}</span>
          </div>
        `).join("")}
      </div>
    `
    : "";

  const readingHtml = mod.readingDigest
    ? `
      <h3 class="section-heading">📖 ${esc(mod.readingDigest.title)}</h3>
      <div class="reading-box">
        <ul>${mod.readingDigest.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
    `
    : "";

  const filesHtml = (mod.files.length || mod.links.length)
    ? `
      <h3 class="section-heading">📎 Podklady a odkazy z Moodlu</h3>
      <div class="resource-row">
        ${mod.files.map((f) => `<a class="btn" href="${esc(f.path)}" download>📥 ${esc(f.label)} <span class="tag tag-overview">${esc(f.type)}</span></a>`).join("")}
        ${mod.links.map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">🔗 ${esc(l.label)}</a>`).join("")}
      </div>
    `
    : "";

  const modImages = MODULE_IMAGES[mod.id] || [];
  const galleryHtml = modImages.length
    ? `
      <h3 class="section-heading">🖼️ Obrazové materiály z přednášky (${modImages.length})</h3>
      <div class="gallery-grid">
        ${modImages.map((img, i) => `
          <figure class="gallery-card" data-gallery-idx="${i}">
            <img src="${esc(img.src)}" alt="${esc(img.caption)}" loading="lazy" />
            <figcaption><strong>Slajd ${img.slide}:</strong> ${esc(img.caption)}</figcaption>
          </figure>
        `).join("")}
      </div>
    `
    : "";

  const prevMod = activeIndex > 0 ? filtered[activeIndex - 1] : null;
  const nextMod = activeIndex < filtered.length - 1 ? filtered[activeIndex + 1] : null;

  return `
    <div class="filter-bar">
      <button class="chip ${state.moduleFilter === "all" ? "active" : ""}" data-mod-filter="all">Vše (${COURSE_MODULES.length})</button>
      <button class="chip ${state.moduleFilter === "britain" ? "active" : ""}" data-mod-filter="britain">🇬🇧 Velká Británie</button>
      <button class="chip ${state.moduleFilter === "usa" ? "active" : ""}" data-mod-filter="usa">🇺🇸 USA</button>
    </div>

    <div class="module-layout">
      <aside class="module-list-panel">${listHtml}</aside>

      <article class="module-detail">
        <div class="detail-header">
          <div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              <span class="tag tag-overview">${esc(mod.weekLabel)} · ${esc(mod.date)}</span>
              ${regionBadge(mod.region)}
            </div>
            <h2>${esc(mod.title)}</h2>
            <p class="muted-small">${esc(mod.englishTitle)}</p>
          </div>
          ${canMark ? `
            <button class="btn ${isStudied ? "btn-secondary" : ""}" data-toggle-studied="${esc(mod.id)}">
              ${isStudied ? "✓ Nastudováno" : "☐ Označit jako nastudované"}
            </button>
          ` : ""}
        </div>

        <div class="summary-box">
          <strong>Shrnutí v češtině:</strong> ${esc(mod.summaryCz)}
        </div>

        <h3 class="section-heading">📑 Výpisky z prezentace</h3>
        ${slidesHtml}
        ${termsHtml}
        ${galleryHtml}
        ${readingHtml}
        ${filesHtml}

        <div class="detail-footer">
          ${prevMod ? `<button class="btn" data-select-module="${esc(prevMod.id)}">← ${esc(prevMod.weekLabel)}</button>` : `<span></span>`}
          ${nextMod ? `<button class="btn btn-primary" data-select-module="${esc(nextMod.id)}">${esc(nextMod.weekLabel)} →</button>` : `<span></span>`}
        </div>
      </article>
    </div>
  `;
}

function renderTimeline() {
  const items = TIMELINE_EVENTS.filter((e) => state.timelineFilter === "all" || e.region === state.timelineFilter);
  return `
    <h1 class="page-title" style="margin-top:0;">⏳ Chronologická časová osa</h1>
    <p class="hero-lead">Klíčové letopočty britských a amerických dějin od pravěku po konec 20. století seřazené v čase.</p>

    <div class="filter-bar">
      <button class="chip ${state.timelineFilter === "all" ? "active" : ""}" data-tl-filter="all">Vše (${TIMELINE_EVENTS.length})</button>
      <button class="chip ${state.timelineFilter === "britain" ? "active" : ""}" data-tl-filter="britain">🇬🇧 Velká Británie</button>
      <button class="chip ${state.timelineFilter === "usa" ? "active" : ""}" data-tl-filter="usa">🇺🇸 USA</button>
    </div>

    <div class="timeline">
      ${items.map((e) => `
        <div class="tl-item">
          <span class="tl-dot ${esc(e.region)}"></span>
          <div class="tl-top">
            <span class="tl-year">${esc(e.year)}</span>
            ${regionBadge(e.region)}
            <span class="tag tag-overview">${esc(e.week)}</span>
          </div>
          <h3 style="margin:0.2rem 0 0.25rem;font-family:var(--font-serif);">${esc(e.title)}</h3>
          <p class="muted-small">${esc(e.detail)}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function rebuildCardDeck(filter) {
  state.cardFilter = filter;
  if (filter === "all") state.cardDeck = [...FLASHCARDS];
  else if (filter === "review") {
    const rev = FLASHCARDS.filter((c) => state.reviewCards.has(c.id));
    state.cardDeck = rev.length ? rev : [...FLASHCARDS];
  } else {
    state.cardDeck = FLASHCARDS.filter((c) => c.category === filter);
  }
  state.cardIndex = 0;
  state.cardFlipped = false;
}

function renderFlashcards() {
  if (!state.cardDeck.length) rebuildCardDeck("all");
  const card = state.cardDeck[state.cardIndex] || state.cardDeck[0];
  const isKnown = state.knownCards.has(card.id);
  const isReview = state.reviewCards.has(card.id);

  return `
    <h1 class="page-title" style="margin-top:0;">🗂️ Studijní kartičky</h1>
    <p class="hero-lead">Kliknutím na kartu (nebo klávesou <kbd>Mezerník</kbd>) ji otočíš. Šipkami <kbd>←</kbd> <kbd>→</kbd> listuješ.</p>

    <div class="filter-bar">
      <button class="chip ${state.cardFilter === "all" ? "active" : ""}" data-card-filter="all">Vše (${FLASHCARDS.length})</button>
      <button class="chip ${state.cardFilter === "britain" ? "active" : ""}" data-card-filter="britain">🇬🇧 Británie</button>
      <button class="chip ${state.cardFilter === "usa" ? "active" : ""}" data-card-filter="usa">🇺🇸 USA</button>
      <button class="chip ${state.cardFilter === "review" ? "active" : ""}" data-card-filter="review">🔁 K zopakování (${state.reviewCards.size})</button>
      <button class="btn" id="shuffleCardsBtn" style="margin-left:auto;">🔀 Zamíchat</button>
    </div>

    <div class="flashcard-stage">
      <div class="flashcard-scene" id="flashcardScene">
        <div class="flashcard-inner ${state.cardFlipped ? "flipped" : ""}">
          <div class="flashcard-face flashcard-front">
            <div class="flashcard-meta">
              <span>${esc(card.week)} · ${card.category === "britain" ? "🇬🇧 UK" : "🇺🇸 USA"}</span>
              <span>${state.cardIndex + 1} / ${state.cardDeck.length}</span>
            </div>
            <h2>${esc(card.front)}</h2>
            <p class="muted-small" style="margin-top:1rem;">Klikni pro zobrazení odpovědi</p>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="flashcard-meta">
              <span>${esc(card.front)}</span>
              <span>${isKnown ? "✓ Umím" : isReview ? "🔁 Zopakovat" : ""}</span>
            </div>
            <p>${esc(card.back)}</p>
          </div>
        </div>
      </div>

      <div class="flashcard-controls">
        <div style="display:flex;gap:0.5rem;">
          <button class="btn" id="prevCardBtn">← Předchozí</button>
          <button class="btn" id="nextCardBtn">Další →</button>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn ${isReview ? "btn-primary" : ""}" id="markReviewBtn">🔁 Zopakovat</button>
          <button class="btn ${isKnown ? "btn-secondary" : ""}" id="markKnownBtn">✓ Umím</button>
        </div>
      </div>
    </div>
  `;
}

function normalizeAnswer(val) {
  return String(val || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[´’'`.,]/g, "")
    .trim();
}

function isMockCorrect(item, userVal) {
  const norm = normalizeAnswer(userVal);
  if (!norm) return false;
  return item.accepted.some((acc) => normalizeAnswer(acc) === norm);
}

function renderExam() {
  if (state.examTab === "mock") {
    let score = 0;
    if (state.mockChecked) {
      OFFICIAL_MOCK_TEST.forEach((item) => {
        if (isMockCorrect(item, state.mockAnswers[item.id])) score++;
      });
    }

    const itemsHtml = OFFICIAL_MOCK_TEST.map((item) => {
      const val = state.mockAnswers[item.id] || "";
      const ok = state.mockChecked && isMockCorrect(item, val);
      const cls = state.mockChecked ? (ok ? "correct" : "wrong") : "";
      return `
        <div class="mock-item ${cls}">
          <div style="display:flex;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;">
            <span class="tag ${item.section === "Great Britain" ? "tag-britain" : "tag-usa"}">${esc(item.section)}</span>
            <span class="tag tag-overview">${esc(item.blankLabel)}</span>
          </div>
          <div>${esc(item.prompt)}</div>
          <input class="mock-input" data-mock-id="${esc(item.id)}" value="${esc(val)}" placeholder="Napiš odpověď anglicky..." />
          ${state.mockChecked ? `
            <p class="muted-small" style="margin-top:0.45rem;">
              ${ok ? "✅ Správně!" : "❌"} Oficiální klíč (<code>Mocktest_1.docx</code>): <strong>${esc(item.officialAnswer)}</strong>
            </p>
          ` : ""}
        </div>
      `;
    }).join("");

    return `
      <h1 class="page-title" style="margin-top:0;">✍️ Zkouškový trenažér & Mock Test</h1>
      <p class="hero-lead">Vyzkoušej si oficiální Mock Test z Moodlu (doplňovačka) i velký cvičný test pokrývající všechny přednášky.</p>

      <div class="filter-bar">
        <button class="chip active" data-exam-tab="mock">Oficiální Mock Test z Moodlu (14)</button>
        <button class="chip" data-exam-tab="quiz">Velký cvičný test (${PRACTICE_QUESTIONS.length} otázek)</button>
      </div>

      <div class="card" style="margin-bottom:1rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
        <div>
          <strong>Formát reálné zkoušky:</strong> 30–40 otázek stejného typu v angličtině.
          ${state.mockChecked ? `<span class="tag tag-done" style="margin-left:0.5rem;">Skóre: ${score} / ${OFFICIAL_MOCK_TEST.length}</span>` : ""}
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button class="btn btn-primary" id="checkMockBtn">✓ Vyhodnotit a zobrazit klíč</button>
          <button class="btn" id="resetMockBtn">↺ Vymazat</button>
        </div>
      </div>

      ${itemsHtml}
    `;
  }

  // Practice quiz tab
  const answeredCount = Object.keys(state.quizSelections).length;
  const correctCount = state.quizQuestions.filter((q) => state.quizSelections[q.id] === q.answer).length;

  const qHtml = state.quizQuestions.map((q, idx) => {
    const sel = state.quizSelections[q.id];
    const hasSel = sel !== undefined;
    return `
      <div class="card" style="margin-bottom:0.85rem;">
        <div style="display:flex;gap:0.5rem;align-items:center;margin-bottom:0.4rem;">
          <span class="tag tag-overview">#${idx + 1} · ${esc(q.week)}</span>
          ${regionBadge(q.region)}
        </div>
        <div style="font-weight:600;">${esc(q.q)}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => {
            let cls = "";
            if (hasSel) {
              if (i === q.answer) cls = "correct";
              else if (i === sel) cls = "wrong";
            }
            return `<button class="quiz-opt ${cls}" data-quiz-q="${esc(q.id)}" data-quiz-opt="${i}" ${hasSel ? "disabled" : ""}>${esc(opt)}</button>`;
          }).join("")}
        </div>
        ${hasSel ? `<p class="muted-small" style="margin-top:0.6rem;">💡 ${esc(q.explain)}</p>` : ""}
      </div>
    `;
  }).join("");

  return `
    <h1 class="page-title" style="margin-top:0;">✍️ Zkouškový trenažér & Mock Test</h1>
    <p class="hero-lead">Procvič všechny přednášky formou rychlého kvízu s okamžitým vysvětlením.</p>

    <div class="filter-bar">
      <button class="chip" data-exam-tab="mock">Oficiální Mock Test z Moodlu (14)</button>
      <button class="chip active" data-exam-tab="quiz">Velký cvičný test (${PRACTICE_QUESTIONS.length} otázek)</button>
    </div>

    <div class="card" style="margin-bottom:1rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
      <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
        <button class="chip ${state.quizFilter === "all" ? "active" : ""}" data-quiz-filter="all">Vše (35)</button>
        <button class="chip ${state.quizFilter === "britain" ? "active" : ""}" data-quiz-filter="britain">🇬🇧 Británie (20)</button>
        <button class="chip ${state.quizFilter === "usa" ? "active" : ""}" data-quiz-filter="usa">🇺🇸 USA (15)</button>
        <button class="chip ${state.quizFilter === "random15" ? "active" : ""}" data-quiz-filter="random15">🎲 Náhodných 15</button>
      </div>
      <div style="display:flex;gap:0.65rem;align-items:center;">
        <strong>Skóre: ${correctCount} / ${answeredCount}</strong>
        <button class="btn" id="resetQuizBtn">↺ Resetovat</button>
      </div>
    </div>

    ${qHtml}
  `;
}

function renderReference() {
  let tableHtml = "";
  if (state.refTab === "monarchs") {
    tableHtml = `
      <div class="table-wrap">
        <table class="ref-table">
          <thead><tr><th>Panovník</th><th>Dynastie</th><th>Období</th><th>Klíčové události ke zkoušce</th></tr></thead>
          <tbody>
            ${REFERENCE_TABLES.monarchs.map((r) => `
              <tr>
                <td><strong>${esc(r.name)}</strong></td>
                <td><span class="tag tag-britain">${esc(r.dynasty)}</span></td>
                <td style="font-family:var(--font-mono);white-space:nowrap;">${esc(r.years)}</td>
                <td>${esc(r.key)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  } else if (state.refTab === "presidents") {
    tableHtml = `
      <div class="table-wrap">
        <table class="ref-table">
          <thead><tr><th>Prezident USA</th><th>Období</th><th>Klíčové události ke zkoušce</th></tr></thead>
          <tbody>
            ${REFERENCE_TABLES.presidents.map((r) => `
              <tr>
                <td><strong>${esc(r.name)}</strong></td>
                <td style="font-family:var(--font-mono);white-space:nowrap;">${esc(r.years)}</td>
                <td>${esc(r.key)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  } else {
    tableHtml = `
      <div class="table-wrap">
        <table class="ref-table">
          <thead><tr><th>Dodatek</th><th>Název</th><th>Obsah (Bill of Rights & Reconstruction)</th></tr></thead>
          <tbody>
            ${REFERENCE_TABLES.amendments.map((r) => `
              <tr>
                <td style="font-family:var(--font-mono);white-space:nowrap;"><strong>${esc(r.num)}</strong></td>
                <td><span class="tag tag-usa">${esc(r.title)}</span></td>
                <td>${esc(r.detail)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  return `
    <h1 class="page-title" style="margin-top:0;">📜 Přehledový tahák</h1>
    <p class="hero-lead">Rychlý přehled anglických/britských panovníků, amerických prezidentů a ústavních dodatků USA (Bill of Rights + 14. a 15. dodatek).</p>

    <div class="filter-bar">
      <button class="chip ${state.refTab === "monarchs" ? "active" : ""}" data-ref-tab="monarchs">👑 Britští panovníci</button>
      <button class="chip ${state.refTab === "presidents" ? "active" : ""}" data-ref-tab="presidents">🦅 Prezidenti USA</button>
      <button class="chip ${state.refTab === "amendments" ? "active" : ""}" data-ref-tab="amendments">⚖️ Dodatky Ústavy USA</button>
    </div>

    ${tableHtml}
  `;
}

function renderFiles() {
  const allFiles = COURSE_MODULES.flatMap((m) =>
    m.files.map((f) => ({ ...f, week: m.weekLabel, moduleTitle: m.title, region: m.region }))
  );
  const allLinks = COURSE_MODULES.flatMap((m) =>
    m.links.map((l) => ({ ...l, week: m.weekLabel, moduleTitle: m.title }))
  );

  return `
    <h1 class="page-title" style="margin-top:0;">📥 Všechny stažené soubory z Moodlu</h1>
    <p class="hero-lead">Kompletní archiv 18 originálních souborů z kurzu <a href="${esc(COURSE_META.moodleUrl)}" target="_blank" rel="noopener noreferrer">KAA/BDEAZ na Moodle UPCE</a> a 5 externích odkazů.</p>

    <div class="table-wrap" style="margin-bottom:1.75rem;">
      <table class="ref-table">
        <thead><tr><th>Týden</th><th>Název materiálu</th><th>Typ</th><th>Stáhnout</th></tr></thead>
        <tbody>
          ${allFiles.map((f) => `
            <tr>
              <td><span class="tag tag-overview">${esc(f.week)}</span></td>
              <td><strong>${esc(f.label)}</strong><div class="muted-small">${esc(f.moduleTitle)}</div></td>
              <td><span class="tag ${f.region === "usa" ? "tag-usa" : f.region === "britain" ? "tag-britain" : "tag-overview"}">${esc(f.type)}</span></td>
              <td><a class="btn" href="${esc(f.path)}" download>📥 Stáhnout</a></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <h2 class="section-heading">🔗 Externí studijní odkazy z Moodlu</h2>
    <div class="grid-2">
      ${allLinks.map((l) => `
        <a class="card module-card" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
          <span class="tag tag-overview" style="align-self:flex-start;">${esc(l.week)}</span>
          <strong>${esc(l.label)}</strong>
          <span class="muted-small" style="word-break:break-all;">${esc(l.url)}</span>
        </a>
      `).join("")}
    </div>
  `;
}

function render() {
  const main = $("#mainContent");
  if (state.view === "overview") main.innerHTML = renderOverview();
  else if (state.view === "modules") main.innerHTML = renderModules();
  else if (state.view === "timeline") main.innerHTML = renderTimeline();
  else if (state.view === "flashcards") main.innerHTML = renderFlashcards();
  else if (state.view === "exam") main.innerHTML = renderExam();
  else if (state.view === "reference") main.innerHTML = renderReference();
  else if (state.view === "files") main.innerHTML = renderFiles();
  bindDynamicEvents();
}

function bindDynamicEvents() {
  $$("[data-open-module]").forEach((el) =>
    el.addEventListener("click", () => setView("modules", { moduleId: el.dataset.openModule }))
  );
  $$("[data-hero-img]").forEach((el) =>
    el.addEventListener("click", () => {
      const heroImages = [
        ...(MODULE_IMAGES["week-2"] || []).slice(0, 1),
        ...(MODULE_IMAGES["week-3"] || []).slice(3, 4),
        ...(MODULE_IMAGES["week-9"] || []).slice(0, 1),
        ...(MODULE_IMAGES["week-11"] || []).slice(2, 3)
      ].filter(Boolean);
      openLightbox(heroImages, Number(el.dataset.heroImg));
    })
  );
  $$("[data-gallery-idx]").forEach((el) =>
    el.addEventListener("click", () => {
      const list = MODULE_IMAGES[state.activeModuleId] || [];
      openLightbox(list, Number(el.dataset.galleryIdx));
    })
  );
  $$("[data-go]").forEach((el) =>
    el.addEventListener("click", () => setView(el.dataset.go, { examTab: el.dataset.examTab }))
  );
  $$("[data-select-module]").forEach((el) =>
    el.addEventListener("click", () => {
      state.activeModuleId = el.dataset.selectModule;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    })
  );
  $$("[data-mod-filter]").forEach((el) =>
    el.addEventListener("click", () => {
      state.moduleFilter = el.dataset.modFilter;
      render();
    })
  );
  $$("[data-toggle-studied]").forEach((el) =>
    el.addEventListener("click", () => toggleStudied(el.dataset.toggleStudied))
  );
  $$("[data-tl-filter]").forEach((el) =>
    el.addEventListener("click", () => {
      state.timelineFilter = el.dataset.tlFilter;
      render();
    })
  );
  $$("[data-card-filter]").forEach((el) =>
    el.addEventListener("click", () => {
      rebuildCardDeck(el.dataset.cardFilter);
      render();
    })
  );

  const scene = $("#flashcardScene");
  if (scene) {
    scene.addEventListener("click", () => {
      state.cardFlipped = !state.cardFlipped;
      render();
    });
  }
  $("#prevCardBtn")?.addEventListener("click", () => {
    state.cardIndex = (state.cardIndex - 1 + state.cardDeck.length) % state.cardDeck.length;
    state.cardFlipped = false;
    render();
  });
  $("#nextCardBtn")?.addEventListener("click", () => {
    state.cardIndex = (state.cardIndex + 1) % state.cardDeck.length;
    state.cardFlipped = false;
    render();
  });
  $("#shuffleCardsBtn")?.addEventListener("click", () => {
    state.cardDeck = [...state.cardDeck].sort(() => Math.random() - 0.5);
    state.cardIndex = 0;
    state.cardFlipped = false;
    render();
  });
  $("#markKnownBtn")?.addEventListener("click", () => {
    const c = state.cardDeck[state.cardIndex];
    if (!c) return;
    if (state.knownCards.has(c.id)) state.knownCards.delete(c.id);
    else {
      state.knownCards.add(c.id);
      state.reviewCards.delete(c.id);
    }
    saveState();
    state.cardIndex = (state.cardIndex + 1) % state.cardDeck.length;
    state.cardFlipped = false;
    render();
  });
  $("#markReviewBtn")?.addEventListener("click", () => {
    const c = state.cardDeck[state.cardIndex];
    if (!c) return;
    if (state.reviewCards.has(c.id)) state.reviewCards.delete(c.id);
    else {
      state.reviewCards.add(c.id);
      state.knownCards.delete(c.id);
    }
    saveState();
    state.cardIndex = (state.cardIndex + 1) % state.cardDeck.length;
    state.cardFlipped = false;
    render();
  });

  $$("[data-exam-tab]").forEach((el) =>
    el.addEventListener("click", () => {
      state.examTab = el.dataset.examTab;
      render();
    })
  );
  $$("[data-mock-id]").forEach((inp) =>
    inp.addEventListener("input", (e) => {
      state.mockAnswers[inp.dataset.mockId] = e.target.value;
    })
  );
  $("#checkMockBtn")?.addEventListener("click", () => {
    state.mockChecked = true;
    render();
  });
  $("#resetMockBtn")?.addEventListener("click", () => {
    state.mockAnswers = {};
    state.mockChecked = false;
    render();
  });

  $$("[data-quiz-filter]").forEach((el) =>
    el.addEventListener("click", () => {
      const f = el.dataset.quizFilter;
      state.quizFilter = f;
      state.quizSelections = {};
      if (f === "all") state.quizQuestions = [...PRACTICE_QUESTIONS];
      else if (f === "random15") state.quizQuestions = [...PRACTICE_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 15);
      else state.quizQuestions = PRACTICE_QUESTIONS.filter((q) => q.region === f);
      render();
    })
  );
  $$("[data-quiz-q]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.quizSelections[btn.dataset.quizQ] = Number(btn.dataset.quizOpt);
      render();
    })
  );
  $("#resetQuizBtn")?.addEventListener("click", () => {
    state.quizSelections = {};
    render();
  });

  $$("[data-ref-tab]").forEach((el) =>
    el.addEventListener("click", () => {
      state.refTab = el.dataset.refTab;
      render();
    })
  );
}

/* ---------------- GLOBAL SEARCH ---------------- */
function runSearch(query) {
  const q = query.trim().toLowerCase();
  const box = $("#searchResults");
  if (!q) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  const hits = [];
  COURSE_MODULES.forEach((m) => {
    const hay = [
      m.title,
      m.englishTitle,
      m.summaryCz,
      ...m.slides.flatMap((s) => [s.heading, ...s.bullets]),
      ...m.keyTerms.map((t) => `${t.term} ${t.desc}`)
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      hits.push({ title: `${m.weekLabel}: ${m.title}`, sub: m.englishTitle, action: () => setView("modules", { moduleId: m.id }) });
    }
  });

  FLASHCARDS.forEach((c) => {
    if (`${c.front} ${c.back}`.toLowerCase().includes(q)) {
      hits.push({
        title: `Kartička: ${c.front}`,
        sub: c.back.slice(0, 85) + (c.back.length > 85 ? "..." : ""),
        action: () => {
          rebuildCardDeck("all");
          const idx = state.cardDeck.findIndex((x) => x.id === c.id);
          if (idx >= 0) state.cardIndex = idx;
          setView("flashcards");
        }
      });
    }
  });

  if (!hits.length) {
    box.innerHTML = `<div class="search-hit"><span class="search-hit-sub">Nic nenalezeno pro „${esc(query)}“</span></div>`;
  } else {
    box.innerHTML = hits.slice(0, 10).map((h, i) => `
      <button class="search-hit" data-hit-idx="${i}">
        <span class="search-hit-title">${esc(h.title)}</span>
        <span class="search-hit-sub">${esc(h.sub)}</span>
      </button>
    `).join("");
    $$("[data-hit-idx]").forEach((btn) =>
      btn.addEventListener("click", () => {
        hits[Number(btn.dataset.hitIdx)].action();
        box.classList.add("hidden");
      })
    );
  }
  box.classList.remove("hidden");
}

/* ---------------- LIGHTBOX ---------------- */
function openLightbox(list, idx) {
  if (!list.length) return;
  state.lightboxList = list;
  state.lightboxIndex = Math.max(0, Math.min(idx, list.length - 1));
  updateLightboxView();
  $("#lightbox").classList.remove("hidden");
}

function closeLightbox() {
  $("#lightbox").classList.add("hidden");
}

function stepLightbox(delta) {
  if (!state.lightboxList.length) return;
  state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
  updateLightboxView();
}

function updateLightboxView() {
  const item = state.lightboxList[state.lightboxIndex];
  if (!item) return;
  $("#lightboxImg").src = item.src;
  $("#lightboxImg").alt = item.caption;
  $("#lightboxCaption").textContent = `Slajd ${item.slide} · ${item.caption} (${state.lightboxIndex + 1} / ${state.lightboxList.length})`;
}

/* ---------------- INIT & THEME ---------------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function init() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  applyTheme(savedTheme);

  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  $("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
    $("#sidebarBackdrop").classList.toggle("hidden");
  });
  $("#sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  $$(".nav-item").forEach((btn) =>
    btn.addEventListener("click", () => setView(btn.dataset.view))
  );

  const searchInput = $("#globalSearch");
  searchInput.addEventListener("input", (e) => runSearch(e.target.value));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) $("#searchResults").classList.add("hidden");
  });

  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  $("#lightboxNext").addEventListener("click", () => stepLightbox(1));
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox").classList.contains("hidden")) {
      if (e.code === "Escape") closeLightbox();
      else if (e.code === "ArrowRight") stepLightbox(1);
      else if (e.code === "ArrowLeft") stepLightbox(-1);
      return;
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (state.view === "flashcards") {
      if (e.code === "Space") {
        e.preventDefault();
        state.cardFlipped = !state.cardFlipped;
        render();
      } else if (e.code === "ArrowRight") {
        state.cardIndex = (state.cardIndex + 1) % state.cardDeck.length;
        state.cardFlipped = false;
        render();
      } else if (e.code === "ArrowLeft") {
        state.cardIndex = (state.cardIndex - 1 + state.cardDeck.length) % state.cardDeck.length;
        state.cardFlipped = false;
        render();
      }
    }
  });

  updateProgressUI();
  render();
}

init();
