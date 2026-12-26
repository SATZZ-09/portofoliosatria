/**
 * =========================================================================
 * ENGINE INTERAKTIF PORTOFOLIO DIGITAL v2 (READY TO DEPLOY)
 * Fitur:
 * - SPA Multi-Page Routing (#beranda, #tentang, #project, #pengalaman)
 * - 3D Mouse Parallax pada Hero Typography Sandwich
 * - Dual-Photo Editorial Lookbook (2 Foto Resmi Terkunci, Tanpa Upload)
 * - Interactive Dual-Photo Stack pada Halaman Tentang Saya
 * - Interactive Tech Stack -> Cross-Filter ke Halaman Project
 * - Slide-over Case Study Drawer
 * - Interactive Vertical Timeline & Quick Brief Contact
 * - Command Palette (Ctrl + K)
 * =========================================================================
 */

const state = {
  currentPage: "beranda",
  heroPhotoIndex: 0,      // 0 = foto-biru.jpg, 1 = foto-putih.jpg
  aboutFrontPhoto: "putih", // "putih" di depan, "biru" di belakang
  activeCategory: "Semua",
  activeTechFilter: null,
  selectedSkill: null,
  openTimelineIndex: 0,
  activeCertCategory: "Semua"
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

document.addEventListener("DOMContentLoaded", () => {
  hydrateProfile();
  setupHeroDualPhoto();
  setupAboutPhotoStack();
  renderAboutPage();
  renderProjectsPage();
  renderExperiencePage();
  renderCertificatesPage();
  setupParallaxHero();
  setupRouting();
  setupCommandPalette();
  setupGlobalKeys();
});

/* =========================================================================
   1. HYDRATE PROFIL & KEDUA FOTO RESMI
   ========================================================================= */
function hydrateProfile() {
  const p = PORTFOLIO_DATA.profile;
  document.title = `${p.fullName} — Portofolio Digital`;

  $("#hero-word-back").textContent = p.heroWord;
  $("#hero-word-front").textContent = p.heroWord;
  $("#hud-role").textContent = p.role;
  $("#hud-name").textContent = p.fullName;
  $("#hud-location").textContent = p.location;
  $("#hud-handle").textContent = p.shortHandle;

  // Pasang kedua foto resmi di Beranda, Tentang Saya, dan Kontak
  $("#hero-slide-0").src = p.photos.heroPrimary;
  $("#hero-slide-1").src = p.photos.heroSecondary;
  $("#stack-img-putih").src = p.photos.heroSecondary;
  $("#stack-img-biru").src = p.photos.heroPrimary;
  $("#contact-avatar-img").src = p.photos.heroSecondary;

  $("#about-name").textContent = p.fullName;
  $("#about-role").textContent = `${p.role} • ${p.location}`;
  $("#about-headline").textContent = p.headline;
  $("#about-bio").textContent = p.bio;
  $("#contact-name").textContent = p.fullName;

  // Render statistik ringkas
  $("#about-stats").innerHTML = p.stats
    .map(
      (s) => `
      <div class="stat-mini">
        <div class="stat-mini-num">${s.value}</div>
        <div class="stat-mini-lbl">${s.label}</div>
      </div>`
    )
    .join("");

  // Render prinsip kerja
  $("#about-principles").innerHTML = p.principles
    .map(
      (item, idx) => `
      <div style="display:flex; gap:14px; align-items:flex-start; padding:12px 0; ${idx > 0 ? 'border-top:1px solid var(--border-soft);' : ''}">
        <span style="width:28px; height:28px; border-radius:9px; background:var(--bg-ice); color:var(--blue-shirt); font-weight:800; font-size:0.82rem; display:grid; place-items:center; flex-shrink:0;">0${idx + 1}</span>
        <div>
          <div style="font-weight:700; color:var(--navy-deep); font-size:0.95rem;">${item.title}</div>
          <div style="font-size:0.86rem; color:var(--text-secondary); margin-top:2px;">${item.desc}</div>
        </div>
      </div>`
    )
    .join("");
}

/* =========================================================================
   2. HERO DUAL-PHOTO LOOKBOOK (Hanya 2 Foto Resmi, Aman Saat Deploy)
   ========================================================================= */
function setupHeroDualPhoto() {
  const frame = $("#portrait-frame");
  const slides = [$("#hero-slide-0"), $("#hero-slide-1")];
  const dots = $$(".photo-dot-btn");

  function setHeroPhoto(idx) {
    state.heroPhotoIndex = idx;
    slides.forEach((img, i) => img.classList.toggle("active", i === idx));
    dots.forEach((btn, i) => btn.classList.toggle("active", i === idx));
  }

  dots.forEach((btn) => {
    btn.addEventListener("click", () => {
      setHeroPhoto(Number(btn.getAttribute("data-hero-photo")));
    });
  });

  // Klik langsung pada foto di Beranda juga beralih halus antar 2 foto resmi
  frame.addEventListener("click", () => {
    setHeroPhoto(state.heroPhotoIndex === 0 ? 1 : 0);
  });
}

/* =========================================================================
   3. ABOUT INTERACTIVE DUAL-PHOTO STACK (Foto Putih & Biru)
   ========================================================================= */
function setupAboutPhotoStack() {
  const stage = $("#dual-photo-stage");
  const cardPutih = $("#stack-card-putih");
  const cardBiru = $("#stack-card-biru");
  const caption = $("#stack-caption-btn");

  function swapStack() {
    state.aboutFrontPhoto = state.aboutFrontPhoto === "putih" ? "biru" : "putih";
    const putihOnFront = state.aboutFrontPhoto === "putih";

    cardPutih.classList.toggle("front", putihOnFront);
    cardPutih.classList.toggle("back", !putihOnFront);
    cardBiru.classList.toggle("front", !putihOnFront);
    cardBiru.classList.toggle("back", putihOnFront);

    caption.innerHTML = putihOnFront
      ? `<span>Potret 01 / 02</span> &bull; <span>Klik untuk balik</span>`
      : `<span>Potret 02 / 02</span> &bull; <span>Klik untuk balik</span>`;
  }

  stage.addEventListener("click", swapStack);
  caption.addEventListener("click", swapStack);
}

/* =========================================================================
   4. SPA MULTI-PAGE ROUTING (#beranda, #tentang, #project, #pengalaman)
   ========================================================================= */
function setupRouting() {
  const validPages = ["beranda", "tentang", "project", "pengalaman", "sertifikat"];

  function syncFromHash() {
    const hash = window.location.hash.replace("#", "").trim();
    const target = validPages.includes(hash) ? hash : "beranda";
    navigateTo(target, false);
  }

  $$("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav");
      navigateTo(target, true);
    });
  });

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
}

function navigateTo(pageId, updateHash = true) {
  state.currentPage = pageId;
  if (updateHash && window.location.hash !== `#${pageId}`) {
    window.location.hash = `#${pageId}`;
  }

  $$(".page-view").forEach((view) => {
    view.classList.toggle("active", view.id === `page-${pageId}`);
  });

  $$(".nav-pill-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================================
   5. 3D MOUSE PARALLAX HERO
   ========================================================================= */
function setupParallaxHero() {
  const stage = $("#hero-stage");
  const wordBack = $("#hero-word-back");
  const wordFront = $("#hero-word-front");
  const portrait = $("#hero-portrait-layer");

  if (!stage) return;

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    const textX = relX * 26;
    const textY = relY * 14;
    const photoX = relX * -22;
    const photoY = relY * -12;

    wordBack.style.transform = `translate(calc(-50% + ${textX}px), calc(-50% + ${textY}px))`;
    wordFront.style.transform = `translate(calc(-50% + ${textX}px), calc(-50% + ${textY}px))`;
    portrait.style.transform = `translate(${photoX}px, ${photoY}px)`;
  });

  stage.addEventListener("mouseleave", () => {
    wordBack.style.transform = "translate(-50%, -50%)";
    wordFront.style.transform = "translate(-50%, -50%)";
    portrait.style.transform = "translate(0px, 0px)";
  });
}

/* =========================================================================
   6. HALAMAN TENTANG SAYA — INTERACTIVE TECH STACK
   ========================================================================= */
function renderAboutPage() {
  const container = $("#skill-groups-container");
  const firstSkill = PORTFOLIO_DATA.skillGroups[0].items[0];
  state.selectedSkill = firstSkill;

  container.innerHTML = PORTFOLIO_DATA.skillGroups
    .map(
      (group) => `
      <div>
        <div class="skill-group-label">${group.group}</div>
        <div class="skill-pills">
          ${group.items
            .map(
              (skill) => `
            <button class="skill-pill ${skill.name === firstSkill.name ? "active" : ""}" data-skill="${skill.name}">
              ${skill.name}
            </button>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".skill-pill");
    if (!btn) return;
    const name = btn.getAttribute("data-skill");
    const found = findSkillByName(name);
    if (!found) return;

    state.selectedSkill = found;
    $$(".skill-pill").forEach((el) => el.classList.toggle("active", el.getAttribute("data-skill") === name));
    renderSkillDetail(found);
  });

  renderSkillDetail(firstSkill);
}

function findSkillByName(name) {
  for (const g of PORTFOLIO_DATA.skillGroups) {
    const match = g.items.find((i) => i.name === name);
    if (match) return match;
  }
  return null;
}

function renderSkillDetail(skill) {
  const box = $("#skill-detail-box");
  const relatedCount = PORTFOLIO_DATA.projects.filter((p) =>
    p.techStack.includes(skill.name)
  ).length;

  box.innerHTML = `
    <div style="flex:1; min-width:220px;">
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:4px;">
        <strong style="color:var(--navy-deep); font-size:1rem;">${skill.name}</strong>
        <span style="font-size:0.72rem; font-weight:700; padding:2px 9px; border-radius:99px; background:#FFFFFF; color:var(--blue-shirt); border:1px solid var(--border-blue);">${skill.level}</span>
      </div>
      <p style="font-size:0.88rem; color:var(--text-secondary);">${skill.usage}</p>
    </div>
    ${
      relatedCount > 0
        ? `<button class="btn-primary" style="padding:9px 16px; font-size:0.82rem;" onclick="filterProjectsByTech('${skill.name}')">
             Lihat ${relatedCount} Proyek Terkait &rarr;
           </button>`
        : ""
    }
  `;
}

window.filterProjectsByTech = function (techName) {
  state.activeCategory = "Semua";
  state.activeTechFilter = techName;
  renderProjectsPage();
  navigateTo("project", true);
  showToast(`Menampilkan proyek dengan ${techName}`);
};

/* =========================================================================
   7. HALAMAN PROJECT SAYA — FILTER & SLIDE-OVER DRAWER
   ========================================================================= */
function renderProjectsPage() {
  const categories = ["Semua", ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];
  const tabsWrap = $("#project-filter-tabs");

  tabsWrap.innerHTML = categories
    .map(
      (cat) => `
      <button class="filter-btn ${state.activeCategory === cat && !state.activeTechFilter ? "active" : ""}" data-cat="${cat}">
        ${cat}
      </button>`
    )
    .join("");

  tabsWrap.onclick = (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.activeCategory = btn.getAttribute("data-cat");
    state.activeTechFilter = null;
    renderProjectsPage();
  };

  const techBanner = $("#active-tech-banner");
  if (state.activeTechFilter) {
    techBanner.style.display = "inline-flex";
    techBanner.innerHTML = `
      <span>Filter Teknologi: <strong>${state.activeTechFilter}</strong></span>
      <button onclick="clearTechFilter()" style="border:none; background:var(--navy-deep); color:#fff; width:20px; height:20px; border-radius:50%; cursor:pointer; font-size:0.75rem; line-height:1;">&times;</button>
    `;
  } else {
    techBanner.style.display = "none";
  }

  const filtered = PORTFOLIO_DATA.projects.filter((proj) => {
    if (state.activeTechFilter) return proj.techStack.includes(state.activeTechFilter);
    if (state.activeCategory === "Semua") return true;
    return proj.category === state.activeCategory;
  });

  $("#projects-grid").innerHTML = filtered
    .map(
      (proj) => `
      <article class="project-card" onclick="openProjectDrawer('${proj.id}')">
        <div class="project-banner ${proj.screenshot ? "has-shot" : ""}" style="background:${proj.accentGradient}; color:#FFFFFF;">
          ${proj.screenshot ? `<img class="project-shot" src="${proj.screenshot}" alt="Tangkapan layar ${proj.title.split("—")[0].trim()}" loading="lazy" />` : ""}
          <div style="display:flex; justify-content:space-between; align-items:center; z-index:2;">
            <span style="font-size:0.74rem; font-weight:700; padding:4px 11px; border-radius:99px; background:rgba(255,255,255,0.18); backdrop-filter:blur(6px);">
              ${proj.category}
            </span>
            <span style="font-size:0.78rem; font-weight:700; opacity:0.88;">${proj.year}</span>
          </div>
          <div style="z-index:2;">
            <div style="font-size:0.76rem; opacity:0.82; font-weight:600;">${proj.role}</div>
            <div style="font-size:1.15rem; font-weight:800; line-height:1.2; margin-top:2px;">${proj.title.split("—")[0].trim()}</div>
          </div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.shortDesc}</p>
          <div class="tag-row">
            ${proj.techStack
              .slice(0, 4)
              .map((t) => `<span class="tech-tag">${t}</span>`)
              .join("")}
            ${proj.techStack.length > 4 ? `<span class="tech-tag">+${proj.techStack.length - 4}</span>` : ""}
          </div>
          <div class="card-footer-cta">
            <span>Buka Studi Kasus</span>
            <span>&rarr;</span>
          </div>
        </div>
      </article>`
    )
    .join("");
}

window.clearTechFilter = function () {
  state.activeTechFilter = null;
  renderProjectsPage();
};

window.openProjectDrawer = function (projectId) {
  const proj = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!proj) return;

  $("#drawer-eyebrow").textContent = `${proj.category} • ${proj.year}`;
  $("#drawer-title").textContent = proj.title;

  $("#drawer-body").innerHTML = `
    <div style="border-radius:18px; padding:24px; color:#FFFFFF; background:${proj.accentGradient};">
      <div style="font-size:0.8rem; opacity:0.85; font-weight:600;">Peran dalam Proyek</div>
      <div style="font-size:1.2rem; font-weight:800; margin-top:2px;">${proj.role}</div>
      <p style="font-size:0.9rem; opacity:0.92; margin-top:10px;">${proj.shortDesc}</p>
    </div>

    ${proj.screenshot ? `<figure class="shot-fig" data-lightbox><img src="${proj.screenshot}" alt="Tangkapan layar ${proj.title}" /><figcaption>Tangkapan layar aplikasi &bull; ketuk untuk memperbesar</figcaption></figure>` : ""}

    <div class="case-box">
      <h4>Tantangan / Masalah</h4>
      <p style="font-size:0.92rem; color:var(--text-secondary);">${proj.challenge}</p>
    </div>

    <div class="case-box">
      <h4>Solusi yang Dibangun</h4>
      <p style="font-size:0.92rem; color:var(--text-secondary);">${proj.solution}</p>
    </div>

    <div>
      <h4 style="font-size:0.82rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--navy-deep); margin-bottom:10px;">Fitur & Dampak Utama</h4>
      <ul class="timeline-bullets" style="border-top:none; padding-top:0;">
        ${proj.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </div>

    <div>
      <h4 style="font-size:0.82rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--navy-deep); margin-bottom:10px;">Teknologi yang Digunakan</h4>
      <div class="tag-row" style="margin-bottom:0;">
        ${proj.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
      </div>
    </div>

    <div style="display:flex; flex-wrap:wrap; gap:10px; padding-top:10px; border-top:1px solid var(--border-soft);">
      ${proj.demoUrl ? `<a href="${proj.demoUrl}" target="_blank" rel="noopener" class="btn-primary">Live Demo &nearr;</a>` : ""}
      ${proj.repoUrl && proj.repoUrl !== "#" ? `<a href="${proj.repoUrl}" target="_blank" rel="noopener" class="btn-outline">Lihat Source Code</a>` : ""}
      ${!proj.demoUrl && proj.screenshot ? `<span style="font-size:0.84rem; color:var(--text-muted);">Aplikasi ini bersifat internal, sehingga ditampilkan lewat tangkapan layar.</span>` : ""}
    </div>
  `;

  $("#drawer-backdrop").classList.add("open");
  $("#project-drawer").classList.add("open");
  document.body.style.overflow = "hidden";
};

function closeProjectDrawer() {
  $("#drawer-backdrop").classList.remove("open");
  $("#project-drawer").classList.remove("open");
  document.body.style.overflow = "";
}

$("#drawer-close-btn").addEventListener("click", closeProjectDrawer);
$("#drawer-backdrop").addEventListener("click", closeProjectDrawer);

/* =========================================================================
   8. HALAMAN PENGALAMAN SAYA — TIMELINE INTERAKTIF & QUICK BRIEF
   ========================================================================= */
function renderExperiencePage() {
  const list = $("#timeline-list");
  list.innerHTML = PORTFOLIO_DATA.experiences
    .map(
      (exp, idx) => `
      <div class="timeline-item ${idx === state.openTimelineIndex ? "open" : ""}" data-exp-idx="${idx}">
        <span class="timeline-dot"></span>
        <div class="timeline-head">
          <div>
            <span class="timeline-period">${exp.period}</span>
            <h3 class="timeline-role">${exp.role}</h3>
            <div class="timeline-org">${exp.organization}</div>
          </div>
          <div class="timeline-chevron">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </div>
        </div>
        <p style="font-size:0.9rem; color:var(--text-secondary); margin-top:10px;">${exp.summary}</p>
        <div class="timeline-details">
          <ul class="timeline-bullets">
            ${exp.details.map((d) => `<li>${d}</li>`).join("")}
          </ul>
          <div class="tag-row" style="margin-top:14px; margin-bottom:0;">
            ${exp.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
          </div>
        </div>
      </div>`
    )
    .join("");

  list.onclick = (e) => {
    const item = e.target.closest(".timeline-item");
    if (!item) return;
    const idx = Number(item.getAttribute("data-exp-idx"));
    state.openTimelineIndex = state.openTimelineIndex === idx ? -1 : idx;
    $$(".timeline-item").forEach((el) => {
      el.classList.toggle("open", Number(el.getAttribute("data-exp-idx")) === state.openTimelineIndex);
    });
  };

  const topicWrap = $("#quick-topic-chips");
  const textarea = $("#quick-message-input");
  topicWrap.innerHTML = PORTFOLIO_DATA.quickTopics
    .map(
      (t, i) => `
      <button type="button" class="topic-chip ${i === 0 ? "active" : ""}" data-topic-idx="${i}">
        ${t.label}
      </button>`
    )
    .join("");

  textarea.value = PORTFOLIO_DATA.quickTopics[0].template;

  topicWrap.onclick = (e) => {
    const btn = e.target.closest(".topic-chip");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-topic-idx"));
    $$(".topic-chip").forEach((el) => el.classList.toggle("active", el === btn));
    textarea.value = PORTFOLIO_DATA.quickTopics[idx].template;
  };

  $("#btn-send-email").onclick = () => {
    const msg = encodeURIComponent(textarea.value.trim());
    const subj = encodeURIComponent(`Kontak Portofolio — ${PORTFOLIO_DATA.profile.fullName}`);
    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subj}&body=${msg}`;
  };

  $("#btn-send-wa").onclick = () => {
    const msg = encodeURIComponent(textarea.value.trim());
    window.open(`https://wa.me/${PORTFOLIO_DATA.profile.whatsappNumber}?text=${msg}`, "_blank");
  };
}

/* =========================================================================
   8b. HALAMAN SERTIFIKAT — GALERI FOTO + FILTER KATEGORI
   ========================================================================= */
function renderCertificatesPage() {
  const certs = PORTFOLIO_DATA.certificates || [];
  const grid = $("#certs-grid");
  if (!grid) return;

  const categories = ["Semua", ...new Set(certs.map((c) => c.category))];
  const tabsWrap = $("#cert-filter-tabs");
  tabsWrap.innerHTML = categories
    .map(
      (cat) => `<button class="filter-btn ${state.activeCertCategory === cat ? "active" : ""}" data-cert-cat="${cat}">${cat}</button>`
    )
    .join("");

  tabsWrap.onclick = (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.activeCertCategory = btn.getAttribute("data-cert-cat");
    renderCertificatesPage();
  };

  const filtered = certs.filter(
    (c) => state.activeCertCategory === "Semua" || c.category === state.activeCertCategory
  );
  $("#cert-count").innerHTML = `<span><strong>${filtered.length}</strong> Sertifikat</span>`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="cert-empty">Belum ada sertifikat pada kategori ini.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (c) => `
      <article class="cert-card">
        <figure class="cert-thumb" data-lightbox title="Klik untuk memperbesar">
          <img src="${c.image}" alt="Sertifikat ${c.title}" loading="lazy" />
          <span class="cert-badge">${c.category}</span>
          <span class="cert-zoom">Perbesar &#x2922;</span>
        </figure>
        <div class="cert-body">
          <div class="cert-meta">
            <span>${c.date}</span>
            ${c.achievement ? `<span class="cert-achv">${c.achievement}</span>` : ""}
          </div>
          <h3 class="cert-title">${c.title}</h3>
          <div class="cert-issuer">${c.issuer}</div>
          ${c.description ? `<p class="cert-desc">${c.description}</p>` : ""}
          <div class="cert-footer">
            ${c.credentialId ? `<span class="cert-id" title="Nomor Sertifikat">No. ${c.credentialId}</span>` : "<span></span>"}
            ${c.file ? `<a href="${c.file}" target="_blank" rel="noopener" class="cert-link">Lihat PDF &nearr;</a>` : ""}
          </div>
        </div>
      </article>`
    )
    .join("");
}

/* =========================================================================
   9. COMMAND PALETTE (Ctrl + K) — BERSIH TANPA OPSI UPLOAD
   ========================================================================= */
function setupCommandPalette() {
  const overlay = $("#cmd-modal");
  const input = $("#cmd-search-input");
  const results = $("#cmd-results");

  const getCommands = () => [
    { label: "Ke Halaman Beranda", tag: "Halaman", action: () => navigateTo("beranda") },
    { label: "Ke Halaman Tentang Saya", tag: "Halaman", action: () => navigateTo("tentang") },
    { label: "Ke Halaman Project Saya", tag: "Halaman", action: () => navigateTo("project") },
    { label: "Ke Halaman Pengalaman & Kontak", tag: "Halaman", action: () => navigateTo("pengalaman") },
    { label: "Ke Halaman Sertifikat", tag: "Halaman", action: () => navigateTo("sertifikat") },
    ...(PORTFOLIO_DATA.certificates || []).map((c) => ({
      label: `Lihat Sertifikat: ${c.title}`,
      tag: "Sertifikat",
      action: () => navigateTo("sertifikat")
    })),
    ...PORTFOLIO_DATA.projects.map((p) => ({
      label: `Buka Proyek: ${p.title}`,
      tag: "Studi Kasus",
      action: () => {
        navigateTo("project");
        setTimeout(() => openProjectDrawer(p.id), 180);
      }
    })),
    {
      label: `Salin Email (${PORTFOLIO_DATA.profile.email})`,
      tag: "Kontak",
      action: () => copyEmailToClipboard()
    }
  ];

  function renderCommands(query = "") {
    const q = query.toLowerCase().trim();
    const list = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );

    if (!list.length) {
      results.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-muted); font-size:0.9rem;">Tidak ada hasil untuk "${query}"</div>`;
      return;
    }

    results.innerHTML = list
      .map(
        (cmd, idx) => `
        <button class="cmd-item" data-cmd-idx="${idx}">
          <span style="font-weight:600; font-size:0.92rem;">${cmd.label}</span>
          <span class="cmd-badge">${cmd.tag}</span>
        </button>`
      )
      .join("");

    results.onclick = (e) => {
      const btn = e.target.closest(".cmd-item");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-cmd-idx"));
      closeCmd();
      list[idx].action();
    };
  }

  function openCmd() {
    overlay.classList.add("open");
    input.value = "";
    renderCommands("");
    setTimeout(() => input.focus(), 40);
  }

  function closeCmd() {
    overlay.classList.remove("open");
  }

  $("#btn-open-cmd").addEventListener("click", openCmd);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeCmd();
  });
  input.addEventListener("input", (e) => renderCommands(e.target.value));

  window.openCommandPalette = openCmd;
  window.closeCommandPalette = closeCmd;
}

function setupGlobalKeys() {
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const overlay = $("#cmd-modal");
      if (overlay.classList.contains("open")) {
        window.closeCommandPalette();
      } else {
        window.openCommandPalette();
      }
    }
    if (e.key === "Escape") {
      window.closeCommandPalette();
      closeProjectDrawer();
    }
  });
}

/* =========================================================================
   10. UTILITAS: COPY EMAIL & TOAST
   ========================================================================= */
window.copyEmailToClipboard = function () {
  const email = PORTFOLIO_DATA.profile.email;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Email disalin: ${email}`);
    }).catch(() => {
      showToast(`Email: ${email}`);
    });
  } else {
    showToast(`Email: ${email}`);
  }
};

let toastTimer;
window.showToast = function (message) {
  const toast = $("#toast");
  $("#toast-text").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
};
