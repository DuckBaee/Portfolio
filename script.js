const header = document.querySelector("[data-header]");
const progress = document.querySelector("[data-progress]");
const reveals = [...document.querySelectorAll("[data-reveal]")];
const navLinks = [...document.querySelectorAll("[data-nav-link]")];
const sections = [...document.querySelectorAll("[data-section]")];
const tabs = [...document.querySelectorAll("[data-case-tab]")];
const panels = [...document.querySelectorAll("[data-case-panel]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateChrome = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.setProperty("--progress", maxScroll > 0 ? (scrollTop / maxScroll).toFixed(4) : 0);
  header.classList.toggle("is-scrolled", scrollTop > 24);

  let current = "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 150 && rect.bottom > 150) current = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle("is-active", link.hash === `#${current}`));
};

const activateCase = (name, focus = false) => {
  const activeTab = tabs.find((tab) => tab.dataset.caseTab === name);
  if (!activeTab) return;

  tabs.forEach((tab) => {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
    tab.tabIndex = selected ? 0 : -1;
  });
  panels.forEach((panel) => {
    const selected = panel.dataset.casePanel === name;
    panel.hidden = !selected;
    panel.classList.toggle("is-active", selected);
  });
  if (focus) activeTab.focus();
};

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateCase(tab.dataset.caseTab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    activateCase(tabs[next].dataset.caseTab, true);
  });
});

document.querySelectorAll('a[href^="#case-"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const name = link.hash.replace("#case-", "");
    if (!tabs.some((tab) => tab.dataset.caseTab === name)) return;
    event.preventDefault();
    activateCase(name);
    document.querySelector("#cases").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}

window.addEventListener("scroll", updateChrome, { passive: true });
window.addEventListener("resize", updateChrome);
updateChrome();
