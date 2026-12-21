const skillsList = ["C#", "Avalonia", "JavaScript", "HTML", "CSS", "Git"];
const skillsContainer = document.getElementById("skills");

skillsList.forEach((item) => {
  const tag = document.createElement("div");
  tag.classList.add("skill-tag");
  tag.textContent = item;
  skillsContainer.appendChild(tag);
});

const FLAGS = {
  ru: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='3' height='2' fill='%23fff'/%3E%3Crect y='0.667' width='3' height='0.667' fill='%230039a6'/%3E%3Crect y='1.333' width='3' height='0.667' fill='%23d52b1e'/%3E%3C/svg%3E",
  en: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3CclipPath id='s'%3E%3Cpath d='M0,0 v30 h60 v-30 z'/%3E%3C/clipPath%3E%3CclipPath id='t'%3E%3Cpath d='M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23s)'%3E%3Cpath d='M0,0 v30 h60 v-30 z' fill='%23012169'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' clip-path='url(%23t)' stroke='%23C8102E' stroke-width='4'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23C8102E' stroke-width='6'/%3E%3C/g%3E%3C/svg%3E",
};

const TITLES = {
  ru: "Арсений Орлов | Junior Developer | Ростов-на-Дону",
  en: "Arseny Orlov | Junior Developer | Rostov-on-Don",
};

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
      showToast(isRu ? "Почта скопирована в буфер обмена" : "Email copied to clipboard");
    } catch (err) {
      console.error("Copy error:", err);
      showToast(isRu ? "Не удалось скопировать почту" : "Failed to copy email");
    }
  });
}

function switchLanguage() {
  const isRu = document.documentElement.lang === "ru";
  const newLang = isRu ? "en" : "ru";

  document.querySelectorAll("[data-ru][data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${newLang}`);
  });

  document.documentElement.lang = newLang;
  document.title = TITLES[newLang];

  const langBtn = document.querySelector(".langToggle");
  const flagImg = document.querySelector(".langToggle img");
  if (flagImg) {
    flagImg.src = FLAGS[newLang];
    flagImg.alt = newLang.toUpperCase();
  }
  if (langBtn) {
    langBtn.setAttribute(
      "aria-label",
      newLang === "ru" ? "Switch language to English" : "Переключить язык на русский"
    );
  }
}

document.querySelector(".langToggle").addEventListener("click", switchLanguage);

async function loadCodewarsStats() {
  const rankEl = document.getElementById("cw-rank");
  const honorEl = document.getElementById("cw-honor");
  const completedEl = document.getElementById("cw-completed");
  const scoreEl = document.getElementById("cw-score");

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
