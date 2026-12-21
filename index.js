const skillsList = ["C#", "Avalonia", "JavaScript", "HTML", "CSS", "Git"];
const skillsContainer = document.getElementById("skills");

if (skillsContainer) {
  skillsList.forEach((item) => {
    const tag = document.createElement("div");
    tag.classList.add("skill-tag");
    tag.textContent = item;
    skillsContainer.appendChild(tag);
  });
}

const FLAGS = {
  ru: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='3' height='2' fill='%23fff'/%3E%3Crect y='0.667' width='3' height='0.667' fill='%230039a6'/%3E%3Crect y='1.333' width='3' height='0.667' fill='%23d52b1e'/%3E%3C/svg%3E",
  en: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3CclipPath id='s'%3E%3Cpath d='M0,0 v30 h60 v-30 z'/%3E%3C/clipPath%3E%3CclipPath id='t'%3E%3Cpath d='M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23s)'%3E%3Cpath d='M0,0 v30 h60 v-30 z' fill='%23012169'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' clip-path='url(%23t)' stroke='%23C8102E' stroke-width='4'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23C8102E' stroke-width='6'/%3E%3C/g%3E%3C/svg%3E",
};

const DEFAULT_TITLES = {
  ru: "Арсений Орлов | Junior Developer | Ростов-на-Дону",
  en: "Arseny Orlov | Junior Developer | Rostov-on-Don",
};

// ========== АВТООБНОВЛЕНИЕ ВОЗРАСТА (1 ОКТЯБРЯ В 00:00 MSK) ==========
const BIRTH_YEAR = 2010;
const BIRTH_MONTH = 10; // Октябрь
const BIRTH_DAY = 1;

function getMoscowDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((p) => [p.type, p.value])
  );
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
  };
}

function getCurrentAge() {
  const now = getMoscowDateParts();
  let age = now.year - BIRTH_YEAR;
  if (now.month < BIRTH_MONTH || (now.month === BIRTH_MONTH && now.day < BIRTH_DAY)) {
    age -= 1;
  }
  return age;
}

function updateAgeText() {
  const ageEl = document.getElementById("ageSubtitle");
  if (!ageEl) return;
  const age = getCurrentAge();
  const ruText = `${age}-летний студент | Ростов-на-Дону`;
  const enText = `${age}-year-old student | Rostov-on-Don`;
  ageEl.setAttribute("data-ru", ruText);
  ageEl.setAttribute("data-en", enText);
  ageEl.textContent = document.documentElement.lang === "en" ? enText : ruText;
}

function scheduleNextBirthdayUpdate() {
  if (!document.getElementById("ageSubtitle")) return;
  const nowParts = getMoscowDateParts();
  const nextYear =
    nowParts.month > BIRTH_MONTH ||
    (nowParts.month === BIRTH_MONTH && nowParts.day >= BIRTH_DAY)
      ? nowParts.year + 1
      : nowParts.year;
  const nextBirthday = new Date(`${nextYear}-10-01T00:00:00+03:00`).getTime();
  const msUntil = nextBirthday - Date.now();
  const maxDelay = 2147483647;

  if (msUntil > 0 && msUntil <= maxDelay) {
    setTimeout(() => {
      updateAgeText();
      scheduleNextBirthdayUpdate();
    }, msUntil + 100);
  }
}

// ========== ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ (LIGHT / DARK) ==========
function updateThemeButtonLabel() {
  const themeBtn = document.getElementById("themeToggle");
  if (!themeBtn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const isRu = document.documentElement.lang === "ru";
  const label = isRu
    ? isDark
      ? "Включить светлую тему"
      : "Включить тёмную тему"
    : isDark
      ? "Switch to light theme"
      : "Switch to dark theme";
  themeBtn.setAttribute("aria-label", label);
  themeBtn.setAttribute("title", label);
}

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateThemeButtonLabel();
  });
}

// ========== TOAST УВЕДОМЛЕНИЕ ==========
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

const copyMail = document.getElementById("copyMail");
if (copyMail) {
  copyMail.addEventListener("click", async (e) => {
    e.preventDefault();
    const text = copyMail.dataset.copy || copyMail.textContent.trim();
    const isRu = document.documentElement.lang === "ru";

    try {
      await navigator.clipboard.writeText(text);
      showToast(
        isRu ? "Почта скопирована в буфер обмена" : "Email copied to clipboard"
      );
    } catch (err) {
      console.error("Copy error:", err);
      showToast(isRu ? "Не удалось скопировать почту" : "Failed to copy email");
    }
  });
}

// ========== ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКА (RU / EN) С СОХРАНЕНИЕМ ==========
function applyLanguage(lang) {
  const targetLang = lang === "en" ? "en" : "ru";
  document.documentElement.lang = targetLang;
  localStorage.setItem("lang", targetLang);

  document.querySelectorAll("[data-ru][data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${targetLang}`);
  });

  const customTitle = document.documentElement.getAttribute(
    `data-title-${targetLang}`
  );
  document.title = customTitle || DEFAULT_TITLES[targetLang];

  const langBtn = document.querySelector(".langToggle");
  const flagImg = document.querySelector(".langToggle img");
  if (flagImg) {
    flagImg.src = FLAGS[targetLang];
    flagImg.alt = targetLang.toUpperCase();
  }
  if (langBtn) {
    langBtn.setAttribute(
      "aria-label",
      targetLang === "ru"
        ? "Switch language to English"
        : "Переключить язык на русский"
    );
  }
  updateThemeButtonLabel();
}

function switchLanguage() {
  const current = document.documentElement.lang === "en" ? "en" : "ru";
  applyLanguage(current === "ru" ? "en" : "ru");
}

const langToggleBtn = document.querySelector(".langToggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", switchLanguage);
}

const savedLang = localStorage.getItem("lang");
applyLanguage(savedLang === "en" ? "en" : "ru");
updateAgeText();
scheduleNextBirthdayUpdate();

// ========== СТАТИСТИКА CODEWARS ==========
async function loadCodewarsStats() {
  const rankEl = document.getElementById("cw-rank");
  const honorEl = document.getElementById("cw-honor");
  const completedEl = document.getElementById("cw-completed");
  const scoreEl = document.getElementById("cw-score");
  if (!rankEl && !honorEl && !completedEl && !scoreEl) return;

  try {
    const res = await fetch("https://www.codewars.com/api/v1/users/Mikaso-Nakamoto");
    if (!res.ok) return;
    const data = await res.json();

    if (rankEl && data.ranks?.overall?.name) {
      rankEl.textContent = data.ranks.overall.name;
    }
    if (honorEl && typeof data.honor === "number") {
      honorEl.textContent = data.honor;
    }
    if (completedEl && typeof data.codeChallenges?.totalCompleted === "number") {
      completedEl.textContent = data.codeChallenges.totalCompleted;
    }
    const jsScore = data.ranks?.languages?.javascript?.score;
    if (scoreEl && typeof jsScore === "number") {
      scoreEl.textContent = jsScore;
    }
  } catch (err) {
    console.warn("Codewars API unavailable, using cached stats:", err);
  }
}

loadCodewarsStats();
