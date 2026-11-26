const header = document.querySelector(".site-header");
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("side-menu");
const backdrop = document.querySelector(".backdrop");
const menuLinks = menu.querySelectorAll("ul a");

/* ---------- Slide-in menu ---------- */
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.classList.toggle("open", open);
  menu.inert = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";

  if (open) {
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("show"));
    menuLinks[0].focus();
  } else {
    backdrop.classList.remove("show");
    setTimeout(() => { if (!menu.classList.contains("open")) backdrop.hidden = true; }, 350);
  }
}

menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
backdrop.addEventListener("click", () => setMenu(false));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuBtn.focus();
  }
});

/* ---------- Header background on scroll ---------- */
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Highlight current section in menu ---------- */
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    menuLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
menuLinks.forEach((a) => {
  const target = document.querySelector(a.getAttribute("href"));
  if (target) spy.observe(target);
});

/* ---------- Work lightbox ---------- */
const box = document.querySelector(".lightbox");
const boxImg = box.querySelector("img");
const boxCaption = box.querySelector("p");

document.querySelectorAll(".work figure button").forEach((btn) => {
  btn.addEventListener("click", () => {
    boxImg.src = btn.dataset.full;
    boxImg.alt = btn.querySelector("img").alt;
    boxCaption.textContent = btn.dataset.caption;
    box.showModal();
  });
});
box.querySelector(".close").addEventListener("click", () => box.close());
box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

/* ---------- Contact form ---------- */
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");

function setError(field, message) {
  form.querySelector(`.error[data-for="${field.id}"]`).textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "";
  const { name, email, message } = form.elements;

  setError(name, name.value.trim() ? "" : "Enter your name.");
  setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Enter a valid email address, like name@example.com.");
  setError(message, message.value.trim().length >= 10 ? "" : "Write at least 10 characters.");

  const firstBad = form.querySelector('[aria-invalid="true"]');
  if (firstBad) { firstBad.focus(); return; }

  // TODO: connect to a form service (Formspree, Netlify Forms) or your own backend.
  form.reset();
  status.textContent = "Message sent. Thank you, I will reply soon.";
});

document.getElementById("year").textContent = new Date().getFullYear();