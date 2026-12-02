/* =========================================================================
   Jingdan (Aria) Yang — Unified Data-Driven Renderer & Bilingual Engine
   Renders shared banner/nav/sidebar/footer + page sections from data/*.js
   ========================================================================= */
(() => {
  "use strict";

  const STORAGE_KEY = "jingdan-site-language";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "zh" ? "zh" : "en";
    } catch (_) {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  // ---- Original Custom SVG Illustrations (preserved verbatim) ----
  const RESEARCH_SVGS = {
    narrative: {
      bg: "#E6F1F3",
      svg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Story panels being scored">
        <rect x="24" y="14" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#2E7D8A" stroke-width="2"/>
        <rect x="90" y="14" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#2E7D8A" stroke-width="2"/>
        <rect x="156" y="14" width="52" height="44" rx="5" fill="#FFFFFF" stroke="#2E7D8A" stroke-width="2"/>
        <path d="M36 30h28M36 40h20" stroke="#8FBFC6" stroke-width="3" stroke-linecap="round"/>
        <path d="M102 30h28M102 40h20" stroke="#8FBFC6" stroke-width="3" stroke-linecap="round"/>
        <path d="M168 30h28M168 40h20" stroke="#8FBFC6" stroke-width="3" stroke-linecap="round"/>
        <path d="M78 36h10M144 36h10" stroke="#C98A2E" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3 4"/>
        <circle cx="288" cy="36" r="21" fill="#FBEFD8" stroke="#C98A2E" stroke-width="2.5"/>
        <path d="m278 36 7 7 13-15" stroke="#C98A2E" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    dld: {
      bg: "#FBEBE6",
      svg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Screening a group of children">
        <g stroke="#E0A897" stroke-width="2.5" fill="none" stroke-linecap="round">
          <circle cx="44" cy="26" r="9"/><path d="M30 58c0-9 6-14 14-14s14 5 14 14"/>
          <circle cx="106" cy="26" r="9"/><path d="M92 58c0-9 6-14 14-14s14 5 14 14"/>
          <circle cx="254" cy="26" r="9"/><path d="M240 58c0-9 6-14 14-14s14 5 14 14"/>
          <circle cx="316" cy="26" r="9"/><path d="M302 58c0-9 6-14 14-14s14 5 14 14"/>
        </g>
        <g stroke="#C55E4A" stroke-width="3" fill="none" stroke-linecap="round">
          <circle cx="178" cy="26" r="9" fill="#FFFFFF"/><path d="M164 58c0-9 6-14 14-14s14 5 14 14"/>
        </g>
        <circle cx="178" cy="36" r="30" fill="none" stroke="#1B4568" stroke-width="2.5"/>
        <path d="m199 57 14 14" stroke="#1B4568" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    dynamic: {
      bg: "#E7F2EA",
      svg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Test, teach, and retest progression">
        <rect x="34" y="42" width="52" height="18" rx="4" fill="#FFFFFF" stroke="#3F7D5C" stroke-width="2"/>
        <rect x="126" y="32" width="52" height="28" rx="4" fill="#FFFFFF" stroke="#3F7D5C" stroke-width="2"/>
        <rect x="218" y="18" width="52" height="42" rx="4" fill="#DFF0E4" stroke="#3F7D5C" stroke-width="2.5"/>
        <path d="M46 51h20M138 46h20M230 39h20" stroke="#8FC0A4" stroke-width="3" stroke-linecap="round"/>
        <path d="M92 44c12-4 20-6 30-8" stroke="#C98A2E" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-dasharray="4 4"/>
        <path d="M184 32c12-4 20-7 30-9" stroke="#C98A2E" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-dasharray="4 4"/>
        <path d="M290 44V22h-8l12-14 12 14h-8v22Z" fill="#F6DFB4" stroke="#C98A2E" stroke-width="2" stroke-linejoin="round"/>
      </svg>`
    },
    crossling: {
      bg: "#EEE9F6",
      svg: `<svg viewBox="0 0 360 72" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mandarin and English measures compared">
        <path d="M34 12h96a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H74l-14 12V52H34a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z" fill="#FFFFFF" stroke="#6B5B95" stroke-width="2.5"/>
        <text x="82" y="40" font-family="'Noto Sans SC','PingFang SC',sans-serif" font-size="22" font-weight="700" fill="#6B5B95" text-anchor="middle">中</text>
        <path d="M230 12h96a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-56l-14 12V52h-26a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z" fill="#FFFFFF" stroke="#C55E4A" stroke-width="2.5"/>
        <text x="278" y="39" font-family="sans-serif" font-size="19" font-weight="700" fill="#C55E4A" text-anchor="middle">EN</text>
        <path d="M158 28h44M158 40h44" stroke="#9C8FC4" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
    }
  };

  const CLINICAL_ICONS = {
    asd: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>`,
    social: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/><path d="M11 20h3l4 2v-2h1a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2Z"/></svg>`,
    aac: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 8h3M14 8h3M7 13h10"/></svg>`,
    delay: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V9"/><path d="M8 13c-2.5 0-4-1.6-4-4s1.5-4 4-4"/><path d="M16 9c2.5 0 4 1.6 4 4s-1.5 4-4 4"/></svg>`,
    aphasia: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4a5 5 0 0 0-5 5v1a4 4 0 0 0 0 8h1a4 4 0 0 0 8 0h1a4 4 0 0 0 0-8V9a5 5 0 0 0-5-5Z"/><path d="M12 9v6"/></svg>`,
    dysarthria: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3l2-5 3 10 3-8 2 3h5"/></svg>`,
    cog: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18a5 5 0 0 1-3-9 4 4 0 0 1 7-2 4 4 0 0 1 5 5 4 4 0 0 1-3 6"/><path d="M12 7v13"/></svg>`
  };

  const TEACHING_STRIP_SVG = `<svg viewBox="0 0 720 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teaching, professional training, and clinical supervision">
    <rect x="30" y="18" width="140" height="68" rx="6" fill="#FFFFFF" stroke="#C98A2E" stroke-width="2.5"/>
    <path d="M50 40h100M50 54h78M50 68h54" stroke="#E2BE7E" stroke-width="4" stroke-linecap="round"/>
    <path d="M196 52h40" stroke="#8FBFC6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="5 5"/>
    <g stroke="#2E7D8A" stroke-width="2.5" fill="none" stroke-linecap="round">
      <circle cx="286" cy="42" r="12" fill="#E6F1F3"/><path d="M268 86c0-11 8-18 18-18s18 7 18 18"/>
    </g>
    <g stroke="#6B5B95" stroke-width="2.5" fill="none" stroke-linecap="round">
      <circle cx="362" cy="48" r="10" fill="#EEE9F6"/><path d="M347 86c0-9 7-15 15-15s15 6 15 15"/>
      <circle cx="424" cy="48" r="10" fill="#EEE9F6"/><path d="M409 86c0-9 7-15 15-15s15 6 15 15"/>
    </g>
    <path d="M484 52h40" stroke="#8FBFC6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="5 5"/>
    <path d="M556 22h104a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8h-66l-16 14V70h-22a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8Z" fill="#FFFFFF" stroke="#3F7D5C" stroke-width="2.5"/>
    <path d="m582 48 9 9 22-22" stroke="#3F7D5C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  const H2_ICONS = {
    about: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>`,
    news: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    interests: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>`,
    edu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M5 11v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4Z"/><path d="M20 4h-2a3 3 0 0 0-2 1v14a2.5 2.5 0 0 1 2.5-2.5H20Z"/></svg>`,
    chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M6 20V9m5 11V4m5 16v-7"/></svg>`,
    pen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4 20 10 10 20H4v-6L14 4Z"/></svg>`,
    heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z"/></svg>`,
    briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>`,
    star: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.4 5.5 6 .5-4.5 4 1.3 5.9L12 15.8 6.8 18.9 8.1 13 3.6 9l6-.5L12 3Z"/></svg>`,
    clip: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>`,
    download: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m8 11 4 4 4-4"/><path d="M5 21h14"/></svg>`,
    teach: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5"/><path d="M16 8h5M16 12h5M16 16h3"/></svg>`,
    award: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    service: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B4568" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>`
  };

  function renderSharedChrome(page, lang) {
    const P = window.SITE_PROFILE;
    if (!P) return;

    // Determine page banner text & document title
    let bTitle = P.brand;
    let bSub = lang === "zh" ? P.homeBannerSubZh : P.homeBannerSubEn;
    let docTitle = P.brand;

    if (page === "research" && window.SITE_RESEARCH) {
      bTitle = lang === "zh" ? SITE_RESEARCH.bannerTitleZh : SITE_RESEARCH.bannerTitleEn;
      bSub = lang === "zh" ? SITE_RESEARCH.bannerSubZh : SITE_RESEARCH.bannerSubEn;
      docTitle = `${bTitle} — ${P.brand}`;
    } else if (page === "clinical" && window.SITE_CLINICAL) {
      bTitle = lang === "zh" ? SITE_CLINICAL.bannerTitleZh : SITE_CLINICAL.bannerTitleEn;
      bSub = lang === "zh" ? SITE_CLINICAL.bannerSubZh : SITE_CLINICAL.bannerSubEn;
      docTitle = `${bTitle} — ${P.brand}`;
    } else if (page === "teaching" && window.SITE_TEACHING) {
      bTitle = lang === "zh" ? SITE_TEACHING.bannerTitleZh : SITE_TEACHING.bannerTitleEn;
      bSub = lang === "zh" ? SITE_TEACHING.bannerSubZh : SITE_TEACHING.bannerSubEn;
      docTitle = `${bTitle} — ${P.brand}`;
    }
    document.title = docTitle;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    // Skip link
    const skip = document.querySelector(".skip");
    if (skip) skip.textContent = lang === "zh" ? "跳转到主要内容" : "Skip to content";

    // Banner
    const bannerEl = document.getElementById("site-banner");
    if (bannerEl) {
      bannerEl.innerHTML = `
        <img src="${esc(P.bannerImg)}" alt="">
        <div class="banner__veil"></div>
        <div class="banner__text">
          <div class="banner__inner">
            <p class="banner__title">${esc(bTitle)}</p>
            <p class="banner__sub">${esc(bSub)}</p>
          </div>
        </div>
      `;
    }

    // Navigation
    const navEl = document.getElementById("site-nav");
    if (navEl) {
      const links = [
        { id: "home", href: "index.html", en: "Home", zh: "首页" },
        { id: "research", href: "research.html", en: "Research", zh: "研究" },
        { id: "clinical", href: "clinical.html", en: "Clinical", zh: "临床" },
        { id: "teaching", href: "teaching.html", en: "Teaching", zh: "教学与服务" }
      ];
      const nextLabel = lang === "zh" ? "English" : "中文";
      const ariaLabel = lang === "zh" ? "Switch to English" : "切换到中文";
      navEl.innerHTML = `
        <div class="wrap nav__inner">
          <a class="brand" href="index.html">${esc(P.brand)}</a>
          <nav class="navlinks" aria-label="Primary">
            ${links
              .map(
                (l) =>
                  `<a href="${l.href}"${l.id === page ? ' aria-current="page"' : ""}>${esc(
                    lang === "zh" ? l.zh : l.en
                  )}</a>`
              )
              .join("")}
            <a href="${esc(P.cvUrl)}" target="_blank" rel="noopener">${lang === "zh" ? "简历" : "CV"}</a>
            <button class="language-toggle" type="button" data-language-toggle aria-label="${ariaLabel}" title="${ariaLabel}" aria-pressed="${lang === "zh"}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>
              <span>${nextLabel}</span>
            </button>
          </nav>
        </div>
      `;
      const btn = navEl.querySelector("[data-language-toggle]");
      if (btn) {
        btn.addEventListener("click", () => {
          const next = getLang() === "zh" ? "en" : "zh";
          saveLang(next);
          renderAll(next);
        });
      }
    }

    // Sidebar
    const sideEl = document.getElementById("site-sidebar");
    if (sideEl) {
      const rolesHtml = P.roles
        .map((r) => `<span>${esc(lang === "zh" ? r.zh : r.en)}</span>`)
        .join("<br>");
      const linksHtml = P.socialLinks
        .map(
          (l) =>
            `<a href="${esc(l.url)}" target="_blank" rel="me noopener">${esc(
              lang === "zh" ? l.labelZh : l.labelEn
            )}</a>`
        )
        .join("");
      sideEl.innerHTML = `
        <div class="side__photo"><img src="${esc(P.profileImg)}" alt="${esc(P.brand)}"></div>
        <p class="side__name">${esc(P.brand)}</p>
        <p class="side__role">${rolesHtml}</p>
        <p class="side__meta">${esc(lang === "zh" ? P.departmentZh : P.departmentEn)}</p>
        <p class="side__meta">${esc(lang === "zh" ? P.universityZh : P.universityEn)}</p>
        <p class="side__meta"><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></p>
        <div class="side__links">${linksHtml}</div>
      `;
    }

    // Footer
    const footEl = document.getElementById("site-footer");
    if (footEl) {
      footEl.innerHTML = `
        <div class="wrap foot__inner">
          <span>© ${esc(P.copyrightYear)} ${esc(P.brand)}</span>
          <span><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></span>
        </div>
      `;
    }
  }

  // ---- Home Page ----
  function renderHome(lang) {
    const main = document.getElementById("main");
    const P = window.SITE_PROFILE;
    if (!main || !P) return;

    const aboutParas = (lang === "zh" ? P.aboutZh : P.aboutEn)
      .map((t) => `<p>${esc(t)}</p>`)
      .join("");

    const newsHtml =
      P.recentNews && P.recentNews.length
        ? `<section class="section">
            <h2>${H2_ICONS.news}${lang === "zh" ? "近期动态" : "Recent News"}</h2>
            <ul class="news-list">
              ${P.recentNews
                .map((n) => {
                  const text = esc(lang === "zh" ? n.zh : n.en);
                  const lbl = lang === "zh" ? n.linkLabelZh : n.linkLabelEn;
                  const link =
                    n.url && lbl
                      ? ` <a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(lbl)}</a>`
                      : "";
                  return `<li><span class="news-list__date">${esc(n.date)}</span><span class="news-list__text">${text}${link}</span></li>`;
                })
                .join("")}
            </ul>
          </section>`
        : "";

    const interestsHtml = P.researchInterests
      .map((i) => `<span class="bubble">${esc(lang === "zh" ? i.zh : i.en)}</span>`)
      .join("");

    const eduHtml = P.education
      .map((e) => {
        const desc = lang === "zh" ? e.descZhHtml : e.descEnHtml;
        return `
          <div class="entry">
            <div class="entry__head">
              <p class="entry__role entry__role--flag"><span class="entry__icon" aria-hidden="true">${esc(e.flag)}</span><span>${esc(lang === "zh" ? e.degreeZh : e.degreeEn)}</span></p>
              <span class="entry__when">${esc(lang === "zh" ? e.whenZh : e.whenEn)}</span>
            </div>
            <p class="entry__org">${esc(lang === "zh" ? e.orgZh : e.orgEn)}</p>
            ${desc ? `<p class="entry__desc">${desc}</p>` : ""}
          </div>
        `;
      })
      .join("");

    main.innerHTML = `
      <section class="section">
        <h2>${H2_ICONS.about}${lang === "zh" ? "关于我" : "About"}</h2>
        ${aboutParas}
      </section>
      ${newsHtml}
      <section class="section">
        <h2>${H2_ICONS.interests}${lang === "zh" ? "研究兴趣" : "Research Interests"}</h2>
        <div class="bubbles">${interestsHtml}</div>
      </section>
      <section class="section">
        <h2>${H2_ICONS.edu}${lang === "zh" ? "教育背景" : "Education"}</h2>
        ${eduHtml}
      </section>
    `;
  }

  // ---- Research Page ----
  function renderResearch(lang) {
    const main = document.getElementById("main");
    const R = window.SITE_RESEARCH;
    if (!main || !R) return;

    const areasHtml = R.areas
      .map((a) => {
        const illus = RESEARCH_SVGS[a.key];
        return `
          <article class="card">
            ${illus ? `<div class="card__illus" style="background:${illus.bg};">${illus.svg}</div>` : ""}
            <div class="card__body">
              <h3>${esc(lang === "zh" ? a.titleZh : a.titleEn)}</h3>
              <p>${esc(lang === "zh" ? a.descZh : a.descEn)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    function renderPubList(items) {
      return items
        .map((p) => {
          const note = lang === "zh" ? p.noteZh : p.noteEn;
          const noteHtml = note ? `<span class="pub-note">[${esc(note)}]</span>` : "";
          const linksHtml =
            p.links && p.links.length
              ? `<span class="pub-links">${p.links
                  .map(
                    (l) =>
                      `<a class="pub-pill" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`
                  )
                  .join("")}</span>`
              : "";
          return `<li><span class="yr">${esc(p.year)}</span>${p.citationHtml}${noteHtml}${linksHtml}</li>`;
        })
        .join("");
    }

    const expHtml = R.experience
      .map(
        (e) => `
        <div class="entry">
          <div class="entry__head">
            <p class="entry__role">${esc(lang === "zh" ? e.roleZh : e.roleEn)}</p>
            <span class="entry__when">${esc(lang === "zh" ? e.whenZh : e.whenEn)}</span>
          </div>
          <p class="entry__org">${esc(lang === "zh" ? e.orgZh : e.orgEn)}</p>
          <p class="entry__desc">${esc(lang === "zh" ? e.descZh : e.descEn)}</p>
        </div>
      `
      )
      .join("");

    const methodsHtml = R.methods
      .map((m) => `<span class="bubble bubble--alt">${esc(lang === "zh" ? m.zh : m.en)}</span>`)
      .join("");

    main.innerHTML = `
      <section class="section">
        <h2>${H2_ICONS.search}${lang === "zh" ? "研究概述" : "Overview"}</h2>
        <p>${esc(lang === "zh" ? R.overviewZh : R.overviewEn)}</p>
      </section>

      <section class="section">
        <h2>${H2_ICONS.grid}${lang === "zh" ? "研究领域" : "Research Areas"}</h2>
        <div class="cards">${areasHtml}</div>
      </section>

      <section class="section">
        <h2>${H2_ICONS.book}${lang === "zh" ? "论文与会议报告" : "Publications & Presentations"}</h2>
        <p class="subhead">${lang === "zh" ? "论文发表" : "Publications"}</p>
        <ul class="pubs">${renderPubList(R.publications)}</ul>
        <p class="subhead">${lang === "zh" ? "会议报告" : "Conference Presentations"}</p>
        <ul class="pubs">${renderPubList(R.presentations)}</ul>
        <p class="small" style="margin-top:1rem;"><a href="${esc(R.scholarUrl)}" target="_blank" rel="noopener">${lang === "zh" ? "在谷歌学术查看完整列表 →" : "Full list on Google Scholar →"}</a></p>
      </section>

      <section class="section">
        <h2>${H2_ICONS.chart}${lang === "zh" ? "研究经历" : "Research Experience"}</h2>
        ${expHtml}
      </section>

      <section class="section">
        <h2>${H2_ICONS.pen}${lang === "zh" ? "研究方法与工具" : "Methods & Tools"}</h2>
        <div class="bubbles">${methodsHtml}</div>
      </section>
    `;
  }

  // ---- Clinical Page ----
  function renderClinical(lang) {
    const main = document.getElementById("main");
    const C = window.SITE_CLINICAL;
    if (!main || !C) return;

    const posHtml = C.positions
      .map((p) => {
        const bullets = lang === "zh" ? p.bulletsZh : p.bulletsEn;
        const desc = lang === "zh" ? p.descZh : p.descEn;
        const body =
          bullets && bullets.length
            ? `<ul class="tight">${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
            : desc
            ? `<p class="entry__desc">${esc(desc)}</p>`
            : "";
        return `
          <div class="entry">
            <div class="entry__head">
              <p class="entry__role">${esc(lang === "zh" ? p.roleZh : p.roleEn)}</p>
              <span class="entry__when">${esc(lang === "zh" ? p.whenZh : p.whenEn)}</span>
            </div>
            <p class="entry__org">${esc(lang === "zh" ? p.orgZh : p.orgEn)}</p>
            ${body}
          </div>
        `;
      })
      .join("");

    const expBubbles = C.expertise
      .map(
        (x) =>
          `<span class="bubble bubble--icon">${CLINICAL_ICONS[x.icon] || ""}${esc(
            lang === "zh" ? x.zh : x.en
          )}</span>`
      )
      .join("");

    const toolsBubbles = C.assessmentTools
      .map((t) => `<span class="bubble bubble--alt">${esc(t)}</span>`)
      .join("");

    const trainHtml = C.training
      .map((t) => {
        const org = lang === "zh" ? t.orgZh : t.orgEn;
        const desc = lang === "zh" ? t.descZh : t.descEn;
        return `
          <div class="entry">
            <div class="entry__head">
              <p class="entry__role">${esc(lang === "zh" ? t.titleZh : t.titleEn)}</p>
              <span class="entry__when">${esc(lang === "zh" ? t.whenZh : t.whenEn)}</span>
            </div>
            ${org ? `<p class="entry__org">${esc(org)}</p>` : ""}
            ${desc ? `<p class="entry__desc">${esc(desc)}</p>` : ""}
          </div>
        `;
      })
      .join("");

    main.innerHTML = `
      <section class="section">
        <h2>${H2_ICONS.heart}${lang === "zh" ? "临床概述" : "Overview"}</h2>
        <p>${esc(lang === "zh" ? C.overviewZh : C.overviewEn)}</p>
      </section>

      <section class="section">
        <h2>${H2_ICONS.briefcase}${lang === "zh" ? "临床经历" : "Positions"}</h2>
        ${posHtml}
      </section>

      <section class="section">
        <h2>${H2_ICONS.star}${lang === "zh" ? "专业领域" : "Areas of Expertise"}</h2>
        <div class="bubbles">${expBubbles}</div>
      </section>

      <section class="section">
        <h2>${H2_ICONS.clip}${lang === "zh" ? "标准化评估工具" : "Assessment Tools"}</h2>
        <div class="bubbles">${toolsBubbles}</div>
        <p class="small muted" style="margin-top:.9rem;">${esc(lang === "zh" ? C.languagesNoteZh : C.languagesNoteEn)}</p>
      </section>

      <section class="section">
        <h2>${H2_ICONS.download}${lang === "zh" ? "专业培训与认证" : "Professional Training & Development"}</h2>
        ${trainHtml}
      </section>
    `;
  }

  // ---- Teaching, Honors & Service Page ----
  function renderTeaching(lang) {
    const main = document.getElementById("main");
    const T = window.SITE_TEACHING;
    if (!main || !T) return;

    function renderEntries(items, titleKey) {
      return items
        .map((item) => {
          const title = lang === "zh" ? item[titleKey + "Zh"] : item[titleKey + "En"];
          const when = lang === "zh" ? item.whenZh : item.whenEn;
          const org = lang === "zh" ? item.orgZh : item.orgEn;
          const desc = lang === "zh" ? item.descZh : item.descEn;
          return `
            <div class="entry">
              <div class="entry__head">
                <p class="entry__role">${esc(title)}</p>
                ${when ? `<span class="entry__when">${esc(when)}</span>` : ""}
              </div>
              ${org ? `<p class="entry__org">${esc(org)}</p>` : ""}
              ${desc ? `<p class="entry__desc">${esc(desc)}</p>` : ""}
            </div>
          `;
        })
        .join("");
    }

    const honorsSection =
      T.honors && T.honors.length
        ? `<section class="section">
            <h2>${H2_ICONS.award}${lang === "zh" ? "荣誉与奖学金" : "Honors & Awards"}</h2>
            ${renderEntries(T.honors, "title")}
          </section>`
        : "";

    const serviceSection =
      T.service && T.service.length
        ? `<section class="section">
            <h2>${H2_ICONS.service}${lang === "zh" ? "学术与专业服务" : "Academic & Professional Service"}</h2>
            ${renderEntries(T.service, "role")}
          </section>`
        : "";

    main.innerHTML = `
      <section class="section">
        <h2>${H2_ICONS.edu}${lang === "zh" ? "概述" : "Overview"}</h2>
        <div class="strip" style="background:#F4F7F3;">${TEACHING_STRIP_SVG}</div>
        <p>${esc(lang === "zh" ? T.overviewZh : T.overviewEn)}</p>
      </section>

      <section class="section">
        <h2>${H2_ICONS.teach}${lang === "zh" ? "教学与临床督导" : "Teaching & Supervision"}</h2>
        ${renderEntries(T.teaching, "role")}
      </section>

      ${honorsSection}
      ${serviceSection}
    `;
  }

  function renderAll(lang) {
    const page = document.body.dataset.page || "home";
    renderSharedChrome(page, lang);
    if (page === "home") renderHome(lang);
    else if (page === "research") renderResearch(lang);
    else if (page === "clinical") renderClinical(lang);
    else if (page === "teaching") renderTeaching(lang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll(getLang());
  });
})();
