const pages = ["home", "path", "support", "profile", "learn", "help"];
const navButtons = [...document.querySelectorAll(".nav-item")];
const pageEls = Object.fromEntries(pages.map(name => [name, document.getElementById(`page-${name}`)]));
const mainContent = document.getElementById("mainContent");
const STORAGE_KEY = "dalshe-demo-v3";

function localDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
}
function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.date === localDateKey() && Array.isArray(saved.goals)) return saved;
  } catch {}
  return { date: localDateKey(), goals: [] };
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast("Не удалось сохранить отметку в браузере"); }
}
let state = readState();
saveState();

function renderPage(page, options = {}) {
  if (!pageEls[page]) page = "home";
  Object.entries(pageEls).forEach(([name, el]) => {
    el.classList.toggle("active", name === page);
    el.setAttribute("aria-hidden", name === page ? "false" : "true");
  });
  navButtons.forEach(btn => {
    const active = btn.dataset.page === page;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  if (location.hash !== `#${page}`) history.replaceState(null, "", `#${page}`);
  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigate(page, options = {}) {
  if (!pageEls[page]) page = "home";
  const currentPage = document.querySelector(".page.active");
  if (currentPage && currentPage.id === `page-${page}`) return;
  // Slow, gentle cross-fade; CSS handles browsers without View Transitions.
  if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => renderPage(page, options));
  } else {
    renderPage(page, options);
  }
}

// Делегирование кликов: работает и для логотипа, и для карточек, и для ссылок.
document.addEventListener("click", event => {
  const target = event.target.closest("[data-go]");
  if (!target) return;
  event.preventDefault();
  event.stopPropagation();
  navigate(target.dataset.go);
});

navButtons.forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.page)));
window.addEventListener("hashchange", () => {
  const requested = location.hash.slice(1);
  if (pageEls[requested] && !pageEls[requested].classList.contains("active")) {
    navigate(requested, { scroll: false });
  }
});

document.querySelectorAll("[data-goal]").forEach(input => {
  input.checked = state.goals.includes(input.dataset.goal);
  input.addEventListener("change", () => {
    const key = input.dataset.goal;
    state.goals = input.checked ? [...new Set([...state.goals, key])] : state.goals.filter(item => item !== key);
    saveState(); updateProgress();
    showToast(input.checked ? "Маленький шаг засчитан" : "Отметка снята");
  });
});
function updateProgress() {
  document.getElementById("checkinStatus").textContent =
    state.goals.length ? `Отмечено действий: ${state.goals.length}` : "Ещё не отмечено";
  const homeCount = document.getElementById("homeProgressCount");
  const ring = document.querySelector(".progress-ring");
  if (homeCount) homeCount.textContent = `${state.goals.length} / 3`;
  if (ring) ring.style.setProperty("--progress", `${(state.goals.length / 3) * 100}%`);
}
updateProgress();

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

const breathButton = document.getElementById("breathingButton");
const breathOrb = document.getElementById("breathingOrb");
const breathText = document.getElementById("breathingText");
const breathHint = document.getElementById("breathingHint");
let breathing = false, breathTimer = null;
function setBreathPhase(phase) {
  breathOrb.classList.remove("breathe-in", "breathe-out");
  if (phase === "in") {
    breathText.textContent = "Вдох";
    breathHint.textContent = "Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.";
    breathOrb.classList.add("breathe-in");
    breathTimer = setTimeout(() => setBreathPhase("out"), 4000);
  } else {
    breathText.textContent = "Выдох";
    breathHint.textContent = "Спокойный выдох — примерно 6 секунд. Не задерживай дыхание.";
    breathOrb.classList.add("breathe-out");
    breathTimer = setTimeout(() => setBreathPhase("in"), 6000);
  }
}
function stopBreathing() {
  breathing = false; clearTimeout(breathTimer); breathTimer = null;
  breathOrb.classList.remove("breathe-in", "breathe-out");
  breathText.textContent = "Готов?";
  breathHint.textContent = "Упражнение остановлено. Продолжай дышать естественно. При дискомфорте не возобновляй его.";
  breathButton.textContent = "Начать упражнение";
  breathButton.setAttribute("aria-pressed", "false");
}
breathButton.addEventListener("click", () => {
  if (breathing) return stopBreathing();
  breathing = true;
  breathButton.textContent = "Завершить упражнение";
  breathButton.setAttribute("aria-pressed", "true");
  setBreathPhase("in");
});


const exerciseSteps = {
  visual: [
    "Не торопясь, выбери один предмет вокруг себя. Просто посмотри на него так, как удобно.",
    "Заметь два-три цвета или оттенка на этом предмете. Не нужно искать их специально.",
    "Если хочется, отметь про себя его форму, края или фактуру. Можно также просто назвать предмет.",
    "Теперь мягко переведи внимание на другой предмет или на пространство вокруг. На этом можно закончить."
  ],
  panic: [
    "Если возможно, устройся так, чтобы было удобно и устойчиво. Почувствуй поверхность под собой и опору под стопами. Если вставать или двигаться некомфортно — не нужно.",
    "Оглянись вокруг в своём темпе. Назови про себя место, где находишься, и сегодняшний день — если это помогает.",
    "Найди глазами три нейтральных предмета. Можно назвать их цвет или назначение. Не нужно пристально смотреть на одну точку.",
    "Разожми челюсть, если она напряжена, и немного опусти плечи. Позволь дыханию идти само собой. Не делай глубоких вдохов через силу и не задерживай дыхание.",
    "Если можешь, выбери один простой следующий шаг: сделать глоток воды, сесть в более удобное место или написать человеку, которому доверяешь. Не обязательно проходить все шаги."
  ]
};
document.querySelectorAll("[data-exercise]").forEach(card => {
  const type = card.dataset.exercise;
  const step = card.querySelector("[data-exercise-step]");
  const progress = card.querySelector("[data-exercise-progress]");
  const start = card.querySelector('[data-exercise-action="start"]');
  const next = card.querySelector('[data-exercise-action="next"]');
  const stop = card.querySelector('[data-exercise-action="stop"]');
  let index = -1;

  function finish() {
    index = -1;
    step.textContent = "На этом можно остановиться. Спасибо, что уделил себе время. Не нужно добиваться какого-то особого результата.";
    progress.textContent = "Упражнение завершено";
    start.hidden = false;
    start.textContent = "Повторить";
    next.hidden = true;
    stop.hidden = true;
  }
  function showStep() {
    step.textContent = exerciseSteps[type][index];
    progress.textContent = `Шаг ${index + 1} из ${exerciseSteps[type].length} · можно остановиться в любой момент`;
    start.hidden = true;
    next.hidden = false;
    next.textContent = index === exerciseSteps[type].length - 1 ? "Завершить" : "Следующий шаг";
    stop.hidden = false;
  }
  card.addEventListener("click", event => {
    const button = event.target.closest("[data-exercise-action]");
    if (!button) return;
    const action = button.dataset.exerciseAction;
    if (action === "start") {
      index = 0;
      showStep();
    } else if (action === "next") {
      if (index >= exerciseSteps[type].length - 1) finish();
      else { index += 1; showStep(); }
    } else if (action === "stop") {
      finish();
    }
  });
});

document.getElementById("clearDataButton").addEventListener("click", () => {
  if (!confirm("Удалить все отметки, сохранённые этим прототипом в браузере?")) return;
  state = { date: localDateKey(), goals: [] }; saveState();
  document.querySelectorAll("[data-goal]").forEach(input => input.checked = false);
  updateProgress(); showToast("Локальные отметки очищены");
});
document.getElementById("settingsButton").addEventListener("click", () => navigate("profile"));

const initial = location.hash.slice(1);
navigate(pageEls[initial] ? initial : "home", { scroll: false });

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      registration.update().catch(() => {});
    } catch {}
  });
}
