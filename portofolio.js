/* ===== Helper ===== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const navbar = $("#navbar");
const nav = $("#nav");
const burger = $("#burger");
const toTop = $("#toTop");

/* ===== Menu mobile ===== */
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}
burger.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
$$(".nav__link").forEach((link) =>
  link.addEventListener("click", () => setMenu(false)),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* ===== Scroll: bayangan navbar & tombol kembali ke atas ===== */
function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
  toTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

/* ===== Highlight menu aktif sesuai section ===== */
const sections = $$("main section[id]");
const links = $$(".nav__link");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) =>
        l.classList.toggle(
          "active",
          l.getAttribute("href") === "#" + entry.target.id,
        ),
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
sections.forEach((s) => spy.observe(s));

/* ===== Animasi muncul saat scroll + isi progress bar ===== */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      $$(".meter i", entry.target).forEach((bar) => {
        bar.style.width = bar.dataset.level + "%";
      });
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.15 },
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ===== Efek mengetik di hero ===== */
const typedEl = $("#typed");
const phrases = [
  '"Learning every day"',
  '"Open to collaborate"',
  '"Building ideas"',
];
let p = 0,
  i = 0,
  deleting = false;
function type() {
  const text = phrases[p];
  typedEl.textContent = text.slice(0, i);
  if (!deleting && i === text.length) {
    deleting = true;
    return setTimeout(type, 1600);
  }
  if (deleting && i === 0) {
    deleting = false;
    p = (p + 1) % phrases.length;
  }
  i += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
if (typedEl) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    typedEl.textContent = phrases[0];
  else type();
}

/* ===== Validasi form kontak (tanpa backend) ===== */
const form = $("#contactForm");
const status = $("#formStatus");
const rules = {
  name: (v) => v.trim().length >= 2 || "Isi nama minimal 2 karakter.",
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
    "Masukkan email yang valid, contoh: nama@email.com.",
  message: (v) => v.trim().length >= 10 || "Tulis pesan minimal 10 karakter.",
};
function validate(field) {
  const result = rules[field.name](field.value);
  const msg = result === true ? "" : result;
  $(`.error[data-for="${field.name}"]`).textContent = msg;
  field.classList.toggle("invalid", !!msg);
  return !msg;
}
$$("input, textarea", form).forEach((f) =>
  f.addEventListener("input", () => validate(f)),
);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const allValid = $$("input, textarea", form).map(validate).every(Boolean);
  if (!allValid) {
    status.textContent = "";
    return;
  }
  /* Demo: tidak ada backend. Hubungkan ke Formspree/EmailJS bila ingin benar-benar mengirim. */
  status.textContent =
    "Pesan terkirim. Terima kasih, saya akan segera membalas!";
  form.reset();
});

/* ===== Tahun otomatis di footer ===== */
$("#year").textContent = new Date().getFullYear();
