const CATEGORY_FILTERS = [
  { key: "all", label: "전체" },
  { key: "featured", label: "핵심 포트폴리오" },
  { key: "gameplay", label: "게임플레이" },
  { key: "architecture", label: "아키텍처·최적화" },
  { key: "tool", label: "에디터 툴" },
  { key: "ai", label: "AI" },
  { key: "network", label: "네트워크" },
  { key: "data", label: "데이터" }
];

const state = {
  profile: null,
  projects: [],
  devlogs: [],
  projectFilter: "all",
  searchQuery: "",
  devlogFilter: "all"
};

function esc(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function init() {
  try {
    const [profile, projects, devlogs] = await Promise.all([
      fetch("data/profile.json", { cache: "no-cache" }).then((r) => r.json()),
      fetch("data/projects.json", { cache: "no-cache" }).then((r) => r.json()),
      fetch("data/devlogs.json", { cache: "no-cache" }).then((r) => r.json())
    ]);
    state.profile = profile;
    state.projects = [...projects].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    state.devlogs = devlogs;

    renderHero();
    renderProjectFilters();
    renderProjects();
    renderDevlogFilters();
    renderDevlogs();
    renderProfile();
    bindEvents();
    checkInitialHash();
  } catch (err) {
    console.error("Portfolio data load failed:", err);
    document.getElementById("projects-grid").innerHTML =
      `<div class="empty-state">포트폴리오 데이터 로드 실패 · 로컬 확인 시 HTTP 서버(<code>python -m http.server</code>) 실행 필요</div>`;
  }
}

function renderHero() {
  const p = state.profile;
  document.getElementById("hero-eyebrow").textContent = p.stackHeadline;
  document.getElementById("hero-name").textContent = p.name;
  document.getElementById("hero-tagline").textContent = p.tagline;

  document.getElementById("hero-badges").innerHTML = p.badges
    .map((b, i) => `<span class="pill ${i === p.badges.length - 1 ? "pill-dark" : ""}">${esc(b)}</span>`)
    .join("");

  document.getElementById("hero-metrics").innerHTML = p.heroMetrics
    .map(
      (m) => `
      <div class="metric-card">
        <div class="metric-value">${esc(m.value)}</div>
        <div class="metric-label">${esc(m.label)}</div>
        <div class="metric-detail">${esc(m.detail)}</div>
      </div>`
    )
    .join("");

  const c = p.contact;
  document.getElementById("hero-ctas").innerHTML = `
    <a class="btn btn-primary" href="${esc(c.portfolioPdf)}" target="_blank" rel="noopener">📄 포트폴리오 PDF ↗</a>
    <a class="btn" href="${esc(c.featuredVideo)}" target="_blank" rel="noopener">▶ 대표 영상 ↗</a>
    <a class="btn" href="${esc(c.github)}" target="_blank" rel="noopener">GitHub ↗</a>
    <a class="btn" href="${esc(c.resumePdf)}" target="_blank" rel="noopener">이력서 PDF ↗</a>
  `;

  document.getElementById("hero-contact").textContent =
    `${c.phone}  ·  ${c.email}  ·  스토브 정식 출시 / PlayX4 B2B 전시`;
}

function countForCategory(key) {
  if (key === "all") return state.projects.length;
  if (key === "featured") return state.projects.filter((p) => p.featured).length;
  return state.projects.filter((p) => (p.categories || []).includes(key)).length;
}

function renderProjectFilters() {
  const el = document.getElementById("project-filters");
  el.innerHTML = CATEGORY_FILTERS.filter((f) => countForCategory(f.key) > 0)
    .map(
      (f) => `
      <button class="filter-btn ${state.projectFilter === f.key ? "active" : ""}" data-filter="${f.key}" role="tab">
        ${esc(f.label)} (${countForCategory(f.key)})
      </button>`
    )
    .join("");
}

function getFilteredProjects() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.projects.filter((p) => {
    const matchesCat =
      state.projectFilter === "all" ||
      (state.projectFilter === "featured" ? p.featured : (p.categories || []).includes(state.projectFilter));
    if (!matchesCat) return false;
    if (!q) return true;
    const hay = [
      p.title,
      p.subtitle,
      p.summary,
      p.role,
      ...(p.stack || []),
      ...(p.categories || [])
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const list = getFilteredProjects();
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">조건 일치 프로젝트 없음</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const thumbHtml = p.thumbnail
        ? `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy" />`
        : `<div class="card-thumb-placeholder">
             <span class="placeholder-tag">ARCHITECTURE · DATA MODEL</span>
             <div class="placeholder-diagram">${esc(p.title)}<br/>${esc((p.stack || []).join(" · "))}</div>
           </div>`;

      const topMetrics = (p.metrics || []).slice(0, 2);
      const videoBtn = p.links?.video
        ? `<a class="btn btn-sm" href="${esc(p.links.video)}" target="_blank" rel="noopener">▶ 영상 ↗</a>`
        : "";
      const storeBtn = p.links?.store
        ? `<a class="btn btn-sm" href="${esc(p.links.store)}" target="_blank" rel="noopener">스토브 ↗</a>`
        : "";

      return `
      <article class="project-card">
        <div class="card-thumb" data-open-project="${esc(p.id)}">
          ${thumbHtml}
          <span class="status-chip">${esc(p.statusLabel || p.status)}</span>
          ${p.featured ? `<span class="featured-chip">FEATURED</span>` : ""}
        </div>
        <div class="card-body">
          <div class="card-meta">${esc(p.period)} · ${esc(p.team)} · ${esc(p.role)}</div>
          <h3 class="card-title" data-open-project="${esc(p.id)}">${esc(p.title)}</h3>
          <p class="card-subtitle">${esc(p.subtitle)}</p>

          <div class="card-metrics">
            ${topMetrics
              .map(
                (m) => `
              <div class="mini-metric">
                <div class="mini-metric-label">${esc(m.label)}</div>
                <div class="mini-metric-val">${esc(m.value)}</div>
              </div>`
              )
              .join("")}
          </div>

          <div class="stack-row">
            ${(p.stack || []).map((s) => `<span class="stack-chip">${esc(s)}</span>`).join("")}
          </div>

          <div class="card-actions">
            <button class="btn btn-sm btn-primary" data-open-project="${esc(p.id)}">상세 설계·성과 보기</button>
            ${p.links?.github ? `<a class="btn btn-sm" href="${esc(p.links.github)}" target="_blank" rel="noopener">&lt;/&gt; GitHub ↗</a>` : ""}
            ${videoBtn}
            ${storeBtn}
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderDevlogFilters() {
  const projs = Array.from(new Set(state.devlogs.map((d) => d.projectName)));
  const el = document.getElementById("devlog-filters");
  el.innerHTML = [
    `<button class="filter-btn ${state.devlogFilter === "all" ? "active" : ""}" data-devlog-filter="all">전체 (${state.devlogs.length})</button>`,
    ...projs.map((name) => {
      const cnt = state.devlogs.filter((d) => d.projectName === name).length;
      return `<button class="filter-btn ${state.devlogFilter === name ? "active" : ""}" data-devlog-filter="${esc(name)}">${esc(name)} (${cnt})</button>`;
    })
  ].join("");
}

function toBulletList(val) {
  const arr = Array.isArray(val) ? val : [val];
  return `<ul class="devlog-ul">${arr.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function renderDevlogs() {
  const list =
    state.devlogFilter === "all"
      ? state.devlogs
      : state.devlogs.filter((d) => d.projectName === state.devlogFilter);

  document.getElementById("devlog-list").innerHTML = list
    .map(
      (d) => `
      <article class="devlog-card">
        <div class="devlog-top">
          <div class="devlog-top-left">
            <span class="devlog-proj">${esc(d.projectName)}</span>
            ${d.highlight ? `<span class="devlog-highlight">${esc(d.highlight)}</span>` : ""}
          </div>
          <span class="devlog-date">${esc(d.date)}</span>
        </div>
        <h3 class="devlog-title">${esc(d.title)}</h3>
        <div class="devlog-details">
          <div class="devlog-row"><span class="devlog-label">문제</span>${toBulletList(d.problem)}</div>
          <div class="devlog-row"><span class="devlog-label">전환</span>${toBulletList(d.action)}</div>
          <div class="devlog-row"><span class="devlog-label">기준</span>${toBulletList(d.takeaway)}</div>
        </div>
        ${d.codeLink ? `<a class="devlog-link" href="${esc(d.codeLink)}" target="_blank" rel="noopener">&lt;/&gt; 관련 코드 ↗</a>` : ""}
      </article>`
    )
    .join("");
}

function renderProfile() {
  const p = state.profile;
  document.getElementById("strength-list").innerHTML = p.strengths
    .map(
      (s) => `
      <div class="strength-item">
        <div class="strength-head">
          <span class="strength-title">${esc(s.num)}  ${esc(s.title)}</span>
          <span class="strength-en">${esc(s.en)}</span>
        </div>
        <p class="strength-desc">${esc(s.desc)}</p>
      </div>`
    )
    .join("");

  document.getElementById("milestone-list").innerHTML = p.milestones
    .map(
      (m) => `
      <div class="timeline-item">
        <span class="timeline-date">${esc(m.date)}</span>
        <span class="timeline-title">${esc(m.title)}</span>
        <span class="timeline-detail">${esc(m.detail)}</span>
      </div>`
    )
    .join("");

  document.getElementById("education-list").innerHTML = p.education
    .map(
      (e) => `
      <div class="timeline-item">
        <span class="timeline-date">${esc(e.period)}</span>
        <span class="timeline-title">${esc(e.school)} ${esc(e.major)}</span>
      </div>`
    )
    .join("");

  document.getElementById("stack-groups").innerHTML = p.techStack
    .map(
      (g) => `
      <div>
        <div class="stack-group-title">${esc(g.group)}</div>
        <div class="stack-row">
          ${g.items.map((item) => `<span class="stack-chip">${esc(item)}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");
}

function openProjectModal(projectId) {
  const p = state.projects.find((item) => item.id === projectId);
  if (!p) return;

  document.getElementById("modal-meta").textContent = `${p.period}  ·  ${p.team}  ·  ${p.role}`;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-subtitle").textContent = p.subtitle;

  const linksRow = [
    p.links?.github ? `<a class="btn btn-sm btn-primary" href="${esc(p.links.github)}" target="_blank" rel="noopener">&lt;/&gt; GitHub 저장소 ↗</a>` : "",
    p.links?.video ? `<a class="btn btn-sm" href="${esc(p.links.video)}" target="_blank" rel="noopener">▶ 플레이 영상 ↗</a>` : "",
    p.links?.store ? `<a class="btn btn-sm" href="${esc(p.links.store)}" target="_blank" rel="noopener">스토브 출시 페이지 ↗</a>` : "",
    ...(p.extraVideos || []).map(
      (v) => `<a class="btn btn-sm" href="${esc(v.url)}" target="_blank" rel="noopener">▶ ${esc(v.label)} ↗</a>`
    )
  ].join("");

  const galleryHtml = (p.gallery || []).length
    ? `<div>
         <h4 class="modal-section-title">Visual Evidence (클릭하여 확대)</h4>
         <div class="gallery-grid">
           ${p.gallery
             .map(
               (g) => `
             <figure class="gallery-item" data-lightbox-src="${esc(g.src)}" data-lightbox-cap="${esc(g.caption)}">
               <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
               <figcaption>${esc(g.caption)}</figcaption>
             </figure>`
             )
             .join("")}
         </div>
       </div>`
    : "";

  const codeLinksHtml = (p.codeLinks || []).length
    ? `<div>
         <h4 class="modal-section-title">Verified Source Code Deep-Links</h4>
         <div class="code-links-grid">
           ${p.codeLinks
             .map((c) => `<a class="code-link-btn" href="${esc(c.url)}" target="_blank" rel="noopener">&lt;/&gt; ${esc(c.label)} ↗</a>`)
             .join("")}
         </div>
       </div>`
    : "";

  document.getElementById("modal-body").innerHTML = `
    <div>
      <p class="modal-summary">${esc(p.summary)}</p>
      <div class="cta-row" style="margin-top:14px;margin-bottom:0">${linksRow}</div>
    </div>

    <div>
      <h4 class="modal-section-title">Key Metrics &amp; Verification</h4>
      <div class="modal-metrics">
        ${(p.metrics || [])
          .map(
            (m) => `
          <div class="mini-metric">
            <div class="mini-metric-label">${esc(m.label)}</div>
            <div class="mini-metric-val">${esc(m.value)}</div>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <div>
      <h4 class="modal-section-title">Architecture &amp; Troubleshooting (P-A-S-M)</h4>
      <div class="case-list">
        ${(p.cases || [])
          .map(
            (c) => `
          <div class="case-card">
            <h5 class="case-title">${esc(c.title)}</h5>
            <p class="case-row"><strong>문제:</strong> ${esc(c.problem)}</p>
            <p class="case-row"><strong>해결 · 설계:</strong> ${esc(c.solution)}</p>
            <p class="case-row"><strong>성과 · 검증:</strong> ${esc(c.metric)}</p>
          </div>`
          )
          .join("")}
      </div>
    </div>

    ${galleryHtml}
    ${codeLinksHtml}
  `;

  const modal = document.getElementById("project-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", `#project=${encodeURIComponent(projectId)}`);
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (location.hash.startsWith("#project=")) {
    history.replaceState(null, "", "#projects");
  }
}

function openLightbox(src, caption) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-caption").textContent = caption || "";
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
}

function bindEvents() {
  document.getElementById("project-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.projectFilter = btn.dataset.filter;
    renderProjectFilters();
    renderProjects();
  });

  document.getElementById("project-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderProjects();
  });

  document.getElementById("devlog-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-devlog-filter]");
    if (!btn) return;
    state.devlogFilter = btn.dataset.devlogFilter;
    renderDevlogFilters();
    renderDevlogs();
  });

  document.getElementById("hero-main-shot").addEventListener("click", () => openProjectModal("distoria"));

  document.addEventListener("click", (e) => {
    const openTrigger = e.target.closest("[data-open-project]");
    if (openTrigger) {
      openProjectModal(openTrigger.dataset.openProject);
      return;
    }
    const lbTrigger = e.target.closest("[data-lightbox-src]");
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.lightboxSrc, lbTrigger.dataset.lightboxCap);
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeProjectModal);
  document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.getElementById("lightbox").classList.contains("open")) {
      closeLightbox();
    } else if (document.getElementById("project-modal").classList.contains("open")) {
      closeProjectModal();
    }
  });
}

function checkInitialHash() {
  const m = location.hash.match(/^#project=(.+)$/);
  if (m) openProjectModal(decodeURIComponent(m[1]));
}

init();
