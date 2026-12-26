/**
 * EXTRAS v3 — interaksi tambahan yang halus. Dimuat setelah app.js.
 * Tidak mengubah logika lama; hapus <script src="js/extras.js"> untuk menonaktifkan.
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const P = PORTFOLIO_DATA;
  let lastTouch = 0; // waktu terakhir pengguna mengganti foto sendiri

  document.addEventListener("DOMContentLoaded", () => {
    ambient();
    progressBar();
    if (fine && !reduce) cursorGlow();
    marquee();
    floatChips();
    roleRotator();
    photoAutoplay();
    swipePhotos();
    reveal();
    if (fine) spotlight();
    countUp();
    skillMeter();
    shortNavLabels();
    cmdKeyboard();
  });

  /* 1. Latar lembut + bar progres scroll */
  function ambient() {
    const el = document.createElement("div");
    el.className = "ambient";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<span></span><span></span><span></span>";
    document.body.prepend(el);
  }

  function progressBar() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    let tick = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      tick = false;
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("hashchange", () => setTimeout(update, 60));
  }

  /* 2. Cahaya mengikuti kursor (desktop saja) */
  function cursorGlow() {
    const g = document.createElement("div");
    g.className = "cursor-glow";
    document.body.appendChild(g);
    let x = 0, y = 0, raf = 0;
    addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      g.classList.add("on");
      if (!raf) raf = requestAnimationFrame(() => { g.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = 0; });
    });
    document.addEventListener("mouseleave", () => g.classList.remove("on"));
  }

  /* 3. Beranda: marquee teknologi diambil dari data.js */
  function marquee() {
    const stage = $("#hero-stage");
    if (!stage) return;
    const names = [
      ...P.skillGroups.flatMap((g) => g.items.map((i) => i.name)),
      ...P.projects.map((p) => p.title.split("—")[0].trim()),
    ];
    const row = names.map((n) => `<span>${n}</span>`).join("");
    const el = document.createElement("div");
    el.className = "hero-marquee";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="marquee-track">${row}${row}</div>`;
    stage.appendChild(el);
  }

  /* 4. Chip teknologi melayang — klik untuk memfilter proyek */
  function floatChips() {
    const layer = $("#hero-portrait-layer");
    if (!layer) return;
    [["Python", "Python"], ["Flask", "Flask"], ["PWA", "PWA"], ["Tailwind", "Tailwind CSS"]].forEach(([label, tech], i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `float-chip c${i + 1}`;
      b.textContent = label;
      b.title = `Lihat proyek dengan ${tech}`;
      b.style.animationDelay = `${-i * 1.4}s`;
      b.addEventListener("click", () => window.filterProjectsByTech(tech));
      layer.appendChild(b);
    });
  }

  /* 5. Peran bergantian di chip status (opsional: tambah profile.roles di data.js) */
  function roleRotator() {
    const el = $("#hud-role");
    if (!el || reduce) return;
    const roles = P.profile.roles || [P.profile.role, "Python & Flask Developer", "PWA & UI Builder"];
    let i = 0;
    setInterval(() => {
      if (document.hidden || state.currentPage !== "beranda") return;
      el.classList.add("swap");
      setTimeout(() => { i = (i + 1) % roles.length; el.textContent = roles[i]; el.classList.remove("swap"); }, 350);
    }, 3800);
  }

  /* 6. Foto hero berganti otomatis, berhenti sebentar bila pengguna menyentuhnya */
  function photoAutoplay() {
    const frame = $("#portrait-frame");
    if (!frame || reduce) return;
    const mark = () => (lastTouch = Date.now());
    frame.addEventListener("click", mark);
    $$(".photo-dot-btn").forEach((b) => b.addEventListener("click", mark));
    let hover = false;
    frame.addEventListener("mouseenter", () => (hover = true));
    frame.addEventListener("mouseleave", () => (hover = false));
    setInterval(() => {
      if (document.hidden || hover || state.currentPage !== "beranda" || Date.now() - lastTouch < 12000) return;
      const next = state.heroPhotoIndex === 0 ? 1 : 0;
      $$(".photo-dot-btn")[next].click();
      lastTouch = Date.now() - 12000; // klik otomatis tidak dianggap sentuhan pengguna
    }, 6000);
  }

  /* 7. Geser kiri/kanan pada foto (HP & tablet) */
  function swipePhotos() {
    const frame = $("#portrait-frame");
    if (!frame) return;
    let sx = 0, sy = 0;
    frame.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    frame.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        lastTouch = Date.now();
        $$(".photo-dot-btn")[dx < 0 ? 1 : 0].click();
      }
    }, { passive: true });
  }

  /* 8. Kartu muncul perlahan saat terlihat */
  function reveal() {
    if (!("IntersectionObserver" in window) || reduce) return;
    const sel = ".section-header, .bento-card, .project-card, .timeline-item, .contact-card, .cert-card";
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    const watch = (root) => $$(sel, root).forEach((el, i) => {
      if (el.dataset.rv) return;
      el.dataset.rv = "1";
      el.classList.add("rv");
      el.style.setProperty("--d", `${(i % 6) * 70}ms`);
      io.observe(el);
    });
    watch(document);
    new MutationObserver(() => watch($("#projects-grid"))).observe($("#projects-grid"), { childList: true });
    const cg = $("#certs-grid");
    if (cg) new MutationObserver(() => watch(cg)).observe(cg, { childList: true });
  }

  /* 9. Sorotan lembut mengikuti kursor di dalam kartu */
  function spotlight() {
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".bento-card, .project-card, .cert-card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  /* 10. Angka statistik menghitung naik */
  function countUp() {
    if (!("IntersectionObserver" in window) || reduce) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const m = e.target.textContent.trim().match(/^(\d+)(.*)$/);
        if (!m) return;
        const end = +m[1], t0 = performance.now(), dur = 900;
        const step = (t) => {
          const k = Math.min((t - t0) / dur, 1);
          e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + m[2];
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    $$(".stat-mini-num").forEach((el) => io.observe(el));
  }

  /* 11. Meter level di detail skill */
  function skillMeter() {
    const levels = { "Mahir": 90, "Menengah-Mahir": 75, "Menengah": 60 };
    const orig = window.renderSkillDetail;
    const add = (skill) => {
      const box = $("#skill-detail-box");
      if (!box || !skill) return;
      const bar = document.createElement("div");
      bar.className = "skill-meter";
      bar.innerHTML = "<i></i>";
      box.appendChild(bar);
      requestAnimationFrame(() => requestAnimationFrame(() => (bar.firstChild.style.width = (levels[skill.level] || 60) + "%")));
    };
    window.renderSkillDetail = function (skill) { orig(skill); add(skill); };
    add(state.selectedSkill);
  }

  /* 12. Label navigasi singkat di layar sempit */
  function shortNavLabels() {
    const short = { beranda: "Beranda", tentang: "Tentang", project: "Project", pengalaman: "Pengalaman", sertifikat: "Sertifikat" };
    const full = {};
    $$(".nav-pill-btn").forEach((b) => { full[b.dataset.nav] = b.textContent.trim(); b.setAttribute("aria-label", full[b.dataset.nav]); });
    const mq = matchMedia("(max-width: 480px)");
    const apply = () => $$(".nav-pill-btn").forEach((b) => (b.textContent = mq.matches ? short[b.dataset.nav] : full[b.dataset.nav]));
    mq.addEventListener("change", apply);
    apply();
  }

  /* 13. Command palette: panah atas/bawah + Enter */
  function cmdKeyboard() {
    const input = $("#cmd-search-input"), res = $("#cmd-results"), modal = $("#cmd-modal");
    let idx = 0;
    const items = () => $$(".cmd-item", res);
    const mark = () => items().forEach((el, i) => {
      el.classList.toggle("kb", i === idx);
      if (i === idx) el.scrollIntoView({ block: "nearest" });
    });
    input.addEventListener("input", () => { idx = 0; mark(); });
    new MutationObserver(() => { if (modal.classList.contains("open")) { idx = 0; mark(); } })
      .observe(modal, { attributes: true, attributeFilter: ["class"] });
    input.addEventListener("keydown", (e) => {
      const n = items().length;
      if (!n) return;
      if (e.key === "ArrowDown") { e.preventDefault(); idx = (idx + 1) % n; mark(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); idx = (idx - 1 + n) % n; mark(); }
      else if (e.key === "Enter") { e.preventDefault(); items()[idx].click(); }
    });
  }
})();

/* 14. Perbesar tangkapan layar proyek (klik gambar, klik lagi atau Esc untuk menutup) */
(() => {
  const close = () => document.querySelector(".lightbox")?.remove();
  document.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox")) return close();
    const img = e.target.closest("[data-lightbox] img");
    if (!img) return;
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<img src="${img.src}" alt="${img.alt}" />`;
    document.body.appendChild(box);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
})();
