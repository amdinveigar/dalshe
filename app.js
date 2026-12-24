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
  // Native cross-fade where supported; CSS entrance animation is the fallback.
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
