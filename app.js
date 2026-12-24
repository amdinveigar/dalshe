const pages = ["home", "path", "support", "profile", "learn", "help"];
const navButtons = [...document.querySelectorAll(".nav-item")];
const pageEls = Object.fromEntries(pages.map(name => [name, document.getElementById(`page-${name}`)]));
const STORAGE_KEY = "dalshe-demo-v1";

function readState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"goals":[]}'); }
  catch { return { goals: [] }; }
}
function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast("Не удалось сохранить отметку в браузере"); }
}
let state = readState();

function navigate(page) {
  if (!pageEls[page]) return;
  Object.values(pageEls).forEach(el => el.classList.remove("active"));
  pageEls[page].classList.add("active");
  navButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.page === page));
  document.getElementById("mainContent").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (location.hash !== `#${page}`) history.replaceState(null, "", `#${page}`);
}
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.go)));
navButtons.forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.page)));
document.querySelectorAll("[data-goal]").forEach(input => {
  input.checked = state.goals.includes(input.dataset.goal);
  input.addEventListener("change", () => {
    const key = input.dataset.goal;
    state.goals = input.checked ? [...new Set([...state.goals, key])] : state.goals.filter(x => x !== key);
    saveState(state);
    updateProgress();
    showToast(input.checked ? "Маленький шаг засчитан" : "Отметка снята");
  });
});
function updateProgress() {
  const status = document.getElementById("checkinStatus");
  const count = state.goals.length;
  status.textContent = count ? `Отмечено действий: ${count}` : "Ещё не отмечено";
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
breathButton.addEventListener("click", () => {
  breathing = !breathing;
  breathOrb.classList.toggle("breathe", breathing);
  breathText.textContent = breathing ? "Спокойно" : "Вдохни";
  breathHint.textContent = breathing
    ? "Следуй комфортному ритму. Если упражнение неприятно, просто остановись и дыши естественно."
    : "Мягко вдохни, затем спокойно выдохни. Повтори несколько раз в удобном темпе.";
  breathButton.textContent = breathing ? "Завершить упражнение" : "Начать упражнение";
});

document.getElementById("clearDataButton").addEventListener("click", () => {
  if (!confirm("Удалить все отметки, сохранённые этим прототипом в браузере?")) return;
  state = { goals: [] };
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
