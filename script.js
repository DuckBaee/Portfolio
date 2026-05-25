const header = document.querySelector("[data-header]");
const progress = document.querySelector("[data-progress]");
const parallaxImage = document.querySelector("[data-parallax]");
const revealItems = document.querySelectorAll("[data-reveal]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const sections = document.querySelectorAll("[data-section]");
const tiltItems = document.querySelectorAll("[data-tilt]");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const syncProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.setProperty("--progress", amount.toFixed(4));
};

const syncHero = () => {
  if (!parallaxImage || prefersReducedMotion) return;
  const shift = Math.min(window.scrollY * 0.12, 72);
  parallaxImage.style.setProperty("--hero-shift", `${shift}px`);
};

const syncNav = () => {
  let currentId = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 150 && rect.bottom >= 150) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
};

const syncPage = () => {
  syncHeader();
  syncProgress();
  syncHero();
  syncNav();
};

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

tiltItems.forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion) return;
    const rect = item.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    item.style.setProperty("--mx", `${x.toFixed(2)}%`);
    item.style.setProperty("--my", `${y.toFixed(2)}%`);
  });

  item.addEventListener("pointerleave", () => {
    item.style.setProperty("--mx", "50%");
    item.style.setProperty("--my", "50%");
  });
});

window.addEventListener("scroll", syncPage, { passive: true });
window.addEventListener("resize", syncPage);
syncPage();
