const pages = ["home", "path", "support", "profile", "learn", "help"];
const navButtons = [...document.querySelectorAll(".nav-item")];
const pageEls = Object.fromEntries(pages.map(name => [name, document.getElementById(`page-${name}`)]));
const STORAGE_KEY = "dalshe-demo-v2";

function localDateKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.date === localDateKey() && Array.isArray(saved.goals)) return saved;
  } catch { /* Повреждённые или недоступные данные будут заменены пустым состоянием. */ }
  return { date: localDateKey(), goals: [] };
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast("Не удалось сохранить отметку в браузере"); }
}

let state = readState();
saveState(state);

function navigate(page) {
  if (!pageEls[page]) return;
  Object.values(pageEls).forEach(el => el.classList.remove("active"));
  pageEls[page].classList.add("active");
  navButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.page === page));
  document.getElementById("mainContent").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (location.hash !== `#${page}`) history.replaceState(null, "", `#${page}`);
}

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", event => {
    event.preventDefault();
    navigate(btn.dataset.go);
  });
});
navButtons.forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.page)));

document.querySelectorAll("[data-goal]").forEach(input => {
  input.checked = state.goals.includes(input.dataset.goal);
  input.addEventListener("change", () => {
    const key = input.dataset.goal;
    state.goals = input.checked
      ? [...new Set([...state.goals, key])]
      : state.goals.filter(item => item !== key);
    saveState(state);
    updateProgress();
    showToast(input.checked ? "Маленький шаг засчитан" : "Отметка снята");
  });
});

function updateProgress() {
  document.getElementById("checkinStatus").textContent =
    state.goals.length ? `Отмечено действий: ${state.goals.length}` : "Ещё не отмечено";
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
let breathing = false;
let breathTimer = null;

function setBreathPhase(phase) {
  breathOrb.classList.remove("breathe-in", "breathe-out");
  if (phase === "in") {
    breathText.textContent = "Вдох";
    breathHint.textContent = "Мягкий вдох — примерно 4 секунды. Не набирай воздух через силу.";
    breathOrb.classList.add("breathe-in");
    breathTimer = setTimeout(() => setBreathPhase("out"), 4000);
  } else {
    breathText.textContent = "Выдох";
    breathHint.textContent = "Спокойный, ненапряжённый выдох — примерно 6 секунд. Не задерживай дыхание.";
    breathOrb.classList.add("breathe-out");
    breathTimer = setTimeout(() => setBreathPhase("in"), 6000);
  }
}

function stopBreathing() {
  breathing = false;
  clearTimeout(breathTimer);
  breathTimer = null;
  breathOrb.classList.remove("breathe-in", "breathe-out");
  breathText.textContent = "Готов?";
  breathHint.textContent = "Упражнение остановлено. Продолжай дышать естественно. Если почувствовал головокружение или дискомфорт, не возобновляй его.";
  breathButton.textContent = "Начать упражнение";
  breathButton.setAttribute("aria-pressed", "false");
}

breathButton.addEventListener("click", () => {
  if (breathing) {
    stopBreathing();
    return;
  }
  breathing = true;
  breathButton.textContent = "Завершить упражнение";
  breathButton.setAttribute("aria-pressed", "true");
  setBreathPhase("in");
});

document.getElementById("clearDataButton").addEventListener("click", () => {
  if (!confirm("Удалить все отметки, сохранённые этим прототипом в браузере?")) return;
  state = { date: localDateKey(), goals: [] };
  saveState(state);
  document.querySelectorAll("[data-goal]").forEach(input => input.checked = false);
  updateProgress();
  showToast("Локальные отметки очищены");
});

document.getElementById("settingsButton").addEventListener("click", () => navigate("profile"));

const initial = location.hash.replace("#", "");
navigate(pageEls[initial] ? initial : "home");

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
