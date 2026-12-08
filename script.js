/**
 * 知らせを足すときは、公開した事実だけを NEWS に追加する。
 * { date: "2026-11-10", label: "2026.11.10", category: "お知らせ", title: "タイトル" }
 */
document.documentElement.classList.add("js");

const CONTACT_EMAIL = "aaron.intelligence2026@gmail.com";

const NEWS = [];

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const panel = document.querySelector(".nav-panel");
const video = document.querySelector(".sea-video");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderNews() {
  const list = document.querySelector(".news-list");
  const empty = document.querySelector(".news-empty");
  if (!list || !empty || !NEWS.length) return;
  empty.hidden = true;
  for (const item of NEWS) {
    const row = document.createElement("li");
    const time = document.createElement("time");
    time.dateTime = item.date;
    time.textContent = item.label;
    const category = document.createElement("span");
    category.textContent = item.category;
    const title = document.createElement("span");
    title.textContent = item.title;
    row.append(time, category, title);
    list.append(row);
  }
}

function setMenu(open) {
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  toggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
  header.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

function prepareFilm() {
  if (reduceMotion) {
    document.documentElement.classList.add("reduce");
    video.pause();
    video.removeAttribute("autoplay");
    return;
  }
  const play = () => {
    video.play().catch(() => document.documentElement.classList.add("video-paused"));
  };
  if (video.readyState >= 2) play();
  else video.addEventListener("canplay", play, { once: true });
  video.addEventListener("error", () => document.documentElement.classList.add("video-paused"));
}

renderNews();
prepareFilm();

toggle.addEventListener("click", () => setMenu(panel.hidden));

panel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !panel.hidden) setMenu(false);
});

const navLinks = [...document.querySelectorAll(".nav-links a, .nav-panel a")];

const sectionWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((link) => {
      const current = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-current", current);
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

document.querySelectorAll(".chapter").forEach((section) => sectionWatcher.observe(section));

const popTargets = [
  ".chapter-inner > :not(.statement, .flow, .facts, .news-list, .contact-form)",
  ".statement > :not(.mission)",
  ".mission > li",
  ".flow > li",
  ".facts > li",
  ".contact-form > :not([type=hidden], .form-trap)",
].join(", ");
document.querySelectorAll(popTargets).forEach((item) => item.classList.add("pop"));

const revealItems = document.querySelectorAll(".reveal, .pop");
if (reduceMotion) {
  revealItems.forEach((item) => item.classList.add("is-in"));
} else {
  const revealWatcher = new IntersectionObserver((entries) => {
    // 同時に画面へ入ったものは、上から順に少しずつずらして出す
    entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((entry, i) => {
        entry.target.style.setProperty("--pop-delay", `${Math.min(i, 6) * 0.09}s`);
        entry.target.classList.add("is-in");
        revealWatcher.unobserve(entry.target);
      });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  revealItems.forEach((item) => revealWatcher.observe(item));
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  const submit = contactForm.querySelector(".form-submit");
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    status.classList.remove("is-error");
    status.textContent = "送信しています…";
    try {
      const endpoint = contactForm.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) === "false") throw new Error(result.message || "failed");
      contactForm.reset();
      status.textContent = "送信しました。内容を確認のうえ、ご連絡いたします。";
    } catch {
      status.classList.add("is-error");
      status.textContent = `送信できませんでした。お手数ですが ${CONTACT_EMAIL} まで直接ご連絡ください。`;
    } finally {
      submit.disabled = false;
    }
  });
}
