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
async function fetchWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function loadCodewarsStats() {
  const rankEl = document.getElementById("cw-rank");
  const honorEl = document.getElementById("cw-honor");
  const completedEl = document.getElementById("cw-completed");
  const scoreEl = document.getElementById("cw-score");
  if (!rankEl && !honorEl && !completedEl && !scoreEl) return;

  try {
    const res = await fetchWithTimeout("https://www.codewars.com/api/v1/users/Mikaso-Nakamoto");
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

// ========== СТАТИСТИКА GITHUB + КАЛЕНДАРЬ КОММИТОВ ==========
const LANG_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  "C#": "#178600",
  PowerShell: "#012456",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Batchfile: "#C1F12E",
  Shell: "#89e051",
};

function renderLangFallback() {
  const bar = document.getElementById("gh-lang-bar");
  const legend = document.getElementById("gh-lang-legend");
  if (!bar || !legend) return;
  const fallback = [
    ["JavaScript", 35],
    ["C#", 35],
    ["HTML", 15],
    ["TypeScript", 15],
  ];
  bar.innerHTML = "";
  legend.innerHTML = "";
  fallback.forEach(([name, pct]) => {
    const color = LANG_COLORS[name] || "#94a3b8";
    const seg = document.createElement("div");
    seg.className = "gh-lang-seg";
    seg.style.width = `${pct}%`;
    seg.style.background = color;
    bar.appendChild(seg);

    const item = document.createElement("span");
    item.className = "gh-lang-item";
    item.innerHTML = `<span class="gh-lang-dot" style="background:${color}"></span>${name} ${pct}%`;
    legend.appendChild(item);
  });
}

async function loadGitHubStats() {
  const reposEl = document.getElementById("gh-repos");
  const starsEl = document.getElementById("gh-stars");
  const followersEl = document.getElementById("gh-followers");
  const bar = document.getElementById("gh-lang-bar");
  const legend = document.getElementById("gh-lang-legend");
  if (!reposEl && !bar) return;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetchWithTimeout("https://api.github.com/users/Mikaso-Nakamoto"),
      fetchWithTimeout("https://api.github.com/users/Mikaso-Nakamoto/repos?per_page=100"),
    ]);

    if (userRes.ok) {
      const user = await userRes.json();
      if (reposEl && typeof user.public_repos === "number") {
        reposEl.textContent = user.public_repos;
      }
      if (followersEl && typeof user.followers === "number") {
        followersEl.textContent = user.followers;
      }
    }

    if (reposRes.ok) {
      const repos = await reposRes.json();
      if (Array.isArray(repos)) {
        const totalStars = repos.reduce(
          (sum, r) => sum + (Number(r.stargazers_count) || 0),
          0
        );
        if (starsEl) starsEl.textContent = totalStars;

        const counts = {};
        let totalWithLang = 0;
        repos.forEach((r) => {
          if (r.language) {
            counts[r.language] = (counts[r.language] || 0) + 1;
            totalWithLang += 1;
          }
        });

        if (bar && legend && totalWithLang > 0) {
          const sorted = Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
          bar.innerHTML = "";
          legend.innerHTML = "";
          sorted.forEach(([name, cnt]) => {
            const pct = Math.round((cnt / totalWithLang) * 100);
            const color = LANG_COLORS[name] || "#94a3b8";

            const seg = document.createElement("div");
            seg.className = "gh-lang-seg";
            seg.style.width = `${pct}%`;
            seg.style.background = color;
            seg.title = `${name}: ${pct}%`;
            bar.appendChild(seg);

            const item = document.createElement("span");
            item.className = "gh-lang-item";
            const dot = document.createElement("span");
            dot.className = "gh-lang-dot";
            dot.style.background = color;
            item.appendChild(dot);
            item.appendChild(document.createTextNode(`${name} ${pct}%`));
            legend.appendChild(item);
          });
        } else {
          renderLangFallback();
        }
      }
    } else {
      renderLangFallback();
    }
  } catch (err) {
    console.warn("GitHub API unavailable:", err);
    renderLangFallback();
  }
}

async function loadGitHubContributions() {
  const grid = document.getElementById("gh-contrib-grid");
  const totalEl = document.getElementById("gh-contrib-total");
  if (!grid) return;

  try {
    const res = await fetchWithTimeout(
      "https://github-contributions-api.jogruber.de/v4/Mikaso-Nakamoto?y=last"
    );
    if (!res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data.contributions) ? data.contributions : [];
    const total = data.total?.lastYear;

    if (totalEl && typeof total === "number") {
      const ruText = `${total} событий за последний год`;
      const enText = `${total} contributions in the last year`;
      totalEl.setAttribute("data-ru", ruText);
      totalEl.setAttribute("data-en", enText);
      totalEl.textContent = document.documentElement.lang === "en" ? enText : ruText;
    }

    grid.innerHTML = "";
    list.forEach((day) => {
      const cell = document.createElement("span");
      const lvl = Math.min(4, Math.max(0, Number(day.level) || 0));
      cell.className = `contrib-cell lvl-${lvl}`;
      cell.title = `${day.date}: ${day.count}`;
      grid.appendChild(cell);
    });
  } catch (err) {
    console.warn("Contributions API unavailable:", err);
  }
}

loadGitHubStats();
loadGitHubContributions();
