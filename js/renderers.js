/* ==========================================================================
   PURE VIEW RENDERERS
   Renders Desktop Icons, Dock, Mobile Sheet, Spotlight, and the 4 Core Views
   (Work, /tools-style Index, About, Contact).
   ========================================================================== */

(function () {
  const OS = window.PortfolioOS;
  const { cfg, state, t, esc } = OS;

  const ICONS = {
    work: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/></svg>`,
    index: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
    about: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
    contact: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`,
    swag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 3v4M21 5h-4"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.3 7.44 1.97 1.97 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22 14.37 8.22 13.48 9.25 13.02 9.98V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.03 13.05 12.7 13.15 12.46 13.42 11.8 14.03 11.12 15.06 11.12 16.4 11.12 17.07 12.14 17.07 13.64V19.5H20.44V13.02Z"/></svg>`,
    kaggle: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.45 3h2.1c.25 0 .45.2.45.45v10.5l4.85-5.05h3.9l-5.3 5.4 5.7 6.3h-3.8l-3.9-4.35-1.45 1.48v2.42c0 .25-.2.45-.45.45h-2.1a.45.45 0 0 1-.45-.45V3.45c0-.25.2-.45.45-.45Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.84 11.44c1.12-.45 1.7-1.27 1.7-2.42 0-1.85-1.36-2.92-3.6-2.92H2.5v11.8h4.62c2.45 0 3.98-1.2 3.98-3.38 0-1.56-.78-2.67-2.26-3.08ZM4.88 8.02h1.7c.94 0 1.56.4 1.56 1.24 0 .82-.58 1.26-1.56 1.26h-1.7V8.02Zm1.88 7.94H4.88v-2.72h1.94c1.12 0 1.82.46 1.82 1.38 0 .96-.68 1.34-1.88 1.34ZM15.2 7.2h4.74v1.34H15.2V7.2Zm2.34 2.18c-2.6 0-4.38 1.88-4.38 4.42 0 2.66 1.72 4.38 4.46 4.38 1.98 0 3.44-.94 4.02-2.6h-2.16c-.34.62-.96.96-1.78.96-1.28 0-2.06-.78-2.2-2.12h6.32c.06-.34.08-.68.08-1.02 0-2.46-1.64-4.02-4.36-4.02Zm-2.02 3.52c.18-1.12.92-1.84 2-1.84 1.12 0 1.84.72 1.98 1.84h-3.98Z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  };

  function getClockSnapshot() {
    const now = new Date();
    let tz = "LOCAL";
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL";
    } catch (_) {
      tz = "LOCAL";
    }
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    return { tz: tz.toUpperCase(), time: `${hh}:${mm}:${ss}` };
  }

  function getDriveThumbUrl(driveId) {
    return `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w1000`;
  }

  function renderProjectCover(project) {
    const firstVideo = project.videos && project.videos[0];
    const imgSrc =
      project.image ||
      (firstVideo && firstVideo.poster) ||
      (firstVideo && firstVideo.driveId ? getDriveThumbUrl(firstVideo.driveId) : "");
    const artHtml = `<div class="work-card__art cover--${esc(project.coverVariant || "aurora-grid")}" data-code="${esc(project.coverCode || "CASE")}"></div>`;
    if (!imgSrc) return artHtml;

    const pos = project.coverPosition || "50% 50%";
    if (project.coverAspect) {
      return `
        ${artHtml}
        <img class="work-card__backdrop" src="${esc(imgSrc)}" alt="" aria-hidden="true" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()" />
        <div class="work-card__stage">
          <img
            class="work-card__poster"
            src="${esc(imgSrc)}"
            alt="${esc(t(project.title))}"
            loading="lazy"
            referrerpolicy="no-referrer"
            style="aspect-ratio:${esc(project.coverAspect)};object-position:${esc(pos)};"
            onerror="this.remove()"
          />
        </div>
      `;
    }
    return `${artHtml}<img class="work-card__img" src="${esc(imgSrc)}" alt="${esc(t(project.title))}" loading="lazy" referrerpolicy="no-referrer" style="object-position:${esc(pos)};" onerror="this.remove()" />`;
  }

  function getCategoryName(catId) {
    const found = cfg.work.categories.find((c) => c.id === catId);
    return found ? t(found.label) : catId;
  }

  // ==========================================================================
  // 1. WORK VIEW (Grid + In-Window Case Study Detail)
  // ==========================================================================
  function renderWorkContent() {
    if (state.activeProjectId) {
      const project = cfg.work.projects.find((p) => p.id === state.activeProjectId);
      if (project) return renderProjectDetail(project);
    }

    const filtered =
      state.workFilter === "all"
        ? cfg.work.projects
        : cfg.work.projects.filter((p) => p.category === state.workFilter);

    const pills = [
      `<button type="button" class="filter-pill ${state.workFilter === "all" ? "is-active" : ""}" data-action="work-filter" data-filter="all">${esc(t(cfg.work.allFilterLabel))}</button>`,
      ...cfg.work.categories.map(
        (c) =>
          `<button type="button" class="filter-pill ${state.workFilter === c.id ? "is-active" : ""}" data-action="work-filter" data-filter="${esc(c.id)}">${esc(t(c.label))}</button>`
      ),
    ].join("");

    const cards = filtered
      .map((project) => {
        const primaryMetric = project.metrics && project.metrics[0];
        const videoCount = project.videos ? project.videos.length : 0;
        const playBadge = videoCount
          ? `<span class="work-card__play mono" aria-hidden="true">▶ ${
              videoCount > 1
                ? `${videoCount} ${esc(t(cfg.ui.clipsLabel || { vi: "VIDEO", en: "CLIPS" }))}`
                : esc(t(cfg.ui.watchVideo || { vi: "XEM VIDEO", en: "WATCH" }))
            }</span>`
          : "";
        return `
          <button type="button" class="work-card" data-action="open-project" data-project-id="${esc(project.id)}">
            <div class="work-card__media">
              <span class="work-card__badge mono">${esc(project.client)}</span>
              <span class="work-card__year mono">${esc(project.year)}</span>
              ${renderProjectCover(project)}
              ${playBadge}
            </div>
            <div class="work-card__body">
              <h3 class="work-card__title">${esc(t(project.title))}</h3>
              <p class="work-card__summary">${esc(t(project.summary))}</p>
              <div class="work-card__footer">
                ${
                  primaryMetric
                    ? `<div class="work-card__kpi">
                        <span class="work-card__kpi-val">${esc(primaryMetric.value)}</span>
                        <span class="work-card__kpi-lbl mono">${esc(t(primaryMetric.label))}</span>
                      </div>`
                    : `<span></span>`
                }
                <span class="mono">${esc(t(cfg.ui.viewProject))} →</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    return `
      <div class="page-doc">
        <div class="aurora-glow" aria-hidden="true"></div>
        <div class="page-doc__inner">
          <section class="ed-hero">
            <h1 class="ed-hero__title">${esc(t(cfg.work.heroTitle))}</h1>
            <p class="ed-hero__lead">${esc(t(cfg.work.heroLead))}</p>
          </section>

          <div class="filter-bar" role="group" aria-label="${esc(t(cfg.work.filterLabel))}">
            <span class="filter-bar__label mono">${esc(t(cfg.work.filterLabel))} :</span>
            ${pills}
          </div>

          <div class="work-grid">${cards}</div>
        </div>
      </div>
    `;
  }

  function renderProjectMediaStage(project) {
    const videos = project.videos || [];
    if (!videos.length) {
      return `<div class="case-detail__hero-media">${renderProjectCover(project)}</div>`;
    }

    const activeIdx = Math.max(0, Math.min(state.activeVideoIdx || 0, videos.length - 1));
    const activeVideo = videos[activeIdx];
    const viewUrl = activeVideo.driveId
      ? `https://drive.google.com/file/d/${encodeURIComponent(activeVideo.driveId)}/view`
      : "";
    const orient = activeVideo.orientation || "landscape";
    const metaTag = [activeVideo.quality || (activeVideo.src ? "1080P" : ""), activeVideo.duration || ""]
      .filter(Boolean)
      .join(" · ");

    const playerHtml = activeVideo.src
      ? `
        <div class="video-stage__viewport video-stage__viewport--${esc(orient)}">
          <video
            class="video-stage__video js-stage-video"
            src="${esc(activeVideo.src)}"
            ${activeVideo.poster ? `poster="${esc(activeVideo.poster)}"` : ""}
            controls
            playsinline
            preload="metadata"
            ${activeVideo.aspect ? `style="aspect-ratio:${esc(activeVideo.aspect)};"` : ""}
          ></video>
        </div>
      `
      : `
        <div class="video-stage__frame">
          <iframe
            class="video-stage__iframe"
            src="https://drive.google.com/file/d/${encodeURIComponent(activeVideo.driveId)}/preview"
            title="${esc(t(activeVideo.label))}"
            allow="autoplay; fullscreen; picture-in-picture"
            allowfullscreen
            loading="eager"
          ></iframe>
        </div>
      `;

    const playlistHtml =
      videos.length > 1
        ? `
          <div class="video-playlist" role="tablist" aria-label="${esc(t(cfg.ui.variationsLabel || { vi: "DANH SÁCH VIDEO", en: "VIDEO VARIATIONS" }))}">
            ${videos
              .map((v, idx) => {
                const isActive = idx === activeIdx;
                const num = `[${String(idx + 1).padStart(2, "0")}]`;
                const durHtml = v.duration ? `<span class="video-tab__dur mono">${esc(v.duration)}</span>` : "";
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive ? "true" : "false"}"
                    class="video-tab ${isActive ? "is-active" : ""}"
                    data-action="select-video"
                    data-video-idx="${idx}"
                  >
                    <span class="video-tab__num mono">${num}</span>
                    <span class="video-tab__label">${esc(t(v.label))}</span>
                    ${durHtml}
                  </button>
                `;
              })
              .join("")}
          </div>
        `
        : "";

    return `
      <div class="video-stage">
        <div class="video-stage__bar mono">
          <div class="video-stage__now">
            <span class="video-stage__dot" aria-hidden="true"></span>
            <span>${esc(t(cfg.ui.nowPlayingLabel || { vi: "ĐANG PHÁT", en: "NOW PLAYING" }))} :</span>
            <strong class="video-stage__clip-name">${esc(t(activeVideo.label))}</strong>
            ${metaTag ? `<span class="video-stage__meta">${esc(metaTag)}</span>` : ""}
          </div>
          ${
            viewUrl
              ? `<a class="video-stage__ext" href="${esc(viewUrl)}" target="_blank" rel="noopener noreferrer">
                  ${esc(t(cfg.ui.openInDrive || { vi: "Mở trên Drive ↗", en: "Open in Drive ↗" }))}
                </a>`
              : ""
          }
        </div>
        ${playerHtml}
        ${playlistHtml}
      </div>
    `;
  }

  function renderProjectDetail(project) {
    const metrics = project.metrics || [];
    const metricsHtml = metrics
      .map(
        (m) => `
        <div class="case-metric">
          <div class="case-metric__val">${esc(m.value)}</div>
          <div class="case-metric__lbl mono">${esc(t(m.label))}</div>
        </div>
      `
      )
      .join("");

    return `
      <div class="page-doc">
        <div class="aurora-glow" aria-hidden="true"></div>
        <div class="page-doc__inner">
          <div class="case-detail__top">
            <button type="button" class="btn btn--sm btn--ghost" data-action="close-project">${esc(t(cfg.ui.backToWork))}</button>
            <span class="mono">${esc(project.client)} · ${esc(project.year)} · ${esc(getCategoryName(project.category))}</span>
          </div>

          <h1 class="case-detail__title">${esc(t(project.title))}</h1>
          <p class="case-detail__summary">${esc(t(project.summary))}</p>

          ${renderProjectMediaStage(project)}

          ${metricsHtml ? `<div class="case-detail__metrics" style="--metric-cols:${metrics.length}">${metricsHtml}</div>` : ""}

          <div class="case-detail__cols">
            <div class="case-detail__block">
              <h3 class="mono">${esc(t(cfg.ui.challengeHeading))}</h3>
              <p>${esc(t(project.challenge))}</p>
            </div>
            <div class="case-detail__block">
              <h3 class="mono">${esc(t(cfg.ui.solutionHeading))}</h3>
              <p>${esc(t(project.solution))}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 2. INDEX / SERVICES VIEW (EXACT /tools-STYLE [01]..[NN] RULED ROWS)
  // ==========================================================================
  function renderIndexContent() {
    let counter = 0;

    const blocks = cfg.index.categories
      .map((cat) => {
        const catName = t(cat.name);
        const rowsHtml = cat.items
          .map((item) => {
            counter += 1;
            const num = `[${String(counter).padStart(2, "0")}]`;
            const isExpanded = state.expandedIndexIds.has(item.id);
            const listHeading = item.details.listHeading
              ? t(item.details.listHeading)
              : t(cfg.ui.deliverablesHeading);
            const idealForText = item.details.idealFor ? t(item.details.idealFor) : "";
            const deliverables = (t(item.details.deliverables) || [])
              .map((d) => `<li>${esc(d)}</li>`)
              .join("");

            return `
              <article class="row ${isExpanded ? "is-expanded" : ""}">
                <div class="row__main">
                  <div class="row__num mono">${num}</div>
                  <div>
                    <h2 class="row__title">${esc(t(item.title))}</h2>
                    <p class="row__desc">${esc(t(item.description))}</p>
                  </div>
                  <div class="row__action">
                    <button
                      type="button"
                      class="btn btn--sm"
                      aria-expanded="${isExpanded ? "true" : "false"}"
                      data-action="toggle-index-row"
                      data-item-id="${esc(item.id)}"
                    >
                      ${isExpanded ? esc(t(cfg.ui.closeMenu)) : esc(t(item.actionLabel))}
                    </button>
                  </div>
                </div>
                <div class="row__drawer">
                  <div class="drawer-box">
                    <div>
                      <div class="mono" style="color:var(--muted);">${esc(listHeading)}</div>
                      <ul class="drawer-list">${deliverables}</ul>
                    </div>
                    <div class="drawer-meta">
                      <div>
                        <div class="mono" style="color:var(--muted);">${esc(t(cfg.ui.timelineLabel))}</div>
                        <div class="drawer-meta__val">${esc(t(item.details.timeline))}</div>
                      </div>
                      ${
                        idealForText
                          ? `<div>
                              <div class="mono" style="color:var(--muted);">${esc(t(cfg.ui.idealForLabel))}</div>
                              <div class="drawer-meta__val">${esc(idealForText)}</div>
                            </div>`
                          : ""
                      }
                      <div>
                        <button
                          type="button"
                          class="btn btn--sm btn--ghost"
                          data-action="inquire-scope"
                          data-scope-label="${esc(t(item.title))}"
                        >
                          ${esc(t(cfg.ui.inquireThis))}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="cat-block">
            <div class="cat-block__head">
              <span class="cat-tag">${esc(catName)}</span>
            </div>
            <div class="rows">${rowsHtml}</div>
          </section>
        `;
      })
      .join("");

    return `
      <div class="page-doc">
        <div class="page-doc__inner">
          <section class="ed-hero">
            <h1 class="ed-hero__title">${esc(t(cfg.index.heroTitle))}</h1>
            <p class="ed-hero__lead">${esc(t(cfg.index.heroLead))}</p>
          </section>
          ${blocks}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 3. ABOUT VIEW (Aurora, 3D Holographic Card, Client Grid, FAQ)
  // ==========================================================================
  function renderAboutContent() {
    const portraitHtml = cfg.about.portraitImage
      ? `<img class="holo-card__img" src="${esc(cfg.about.portraitImage)}" alt="${esc(cfg.profile.user)}" />`
      : `
        <div class="holo-card__placeholder">
          <div class="mono" style="opacity:0.75;">${esc(t(cfg.about.portraitLabel))}</div>
          <div class="holo-card__monogram">${esc(cfg.profile.monogram)}</div>
          <div class="mono" style="display:flex;justify-content:space-between;opacity:0.75;">
            <span>${esc(cfg.profile.user)}</span>
            <span>${esc(t(cfg.profile.location))}</span>
          </div>
        </div>
      `;

    const statsHtml = cfg.about.stats
      .map(
        (s) => `
        <div class="about-stat">
          <div class="about-stat__val">${esc(s.value)}</div>
          <div class="about-stat__lbl mono">${esc(t(s.label))}</div>
        </div>
      `
      )
      .join("");

    const faqsHtml = cfg.about.faqs
      .map((faq, idx) => {
        const isOpen = state.openFaqIds.has(idx);
        const num = `[${String(idx + 1).padStart(2, "0")}]`;
        return `
          <div class="faq-item ${isOpen ? "is-open" : ""}">
            <button
              type="button"
              class="faq-item__trigger"
              aria-expanded="${isOpen ? "true" : "false"}"
              data-action="toggle-faq"
              data-faq-idx="${idx}"
            >
              <span class="mono" style="color:var(--muted);">${num}</span>
              <span class="faq-item__q">${esc(t(faq.q))}</span>
              <span class="faq-item__plus mono">${isOpen ? "−" : "+"}</span>
            </button>
            <div class="faq-item__ans">${esc(t(faq.a))}</div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="page-doc">
        <div class="aurora-glow" aria-hidden="true"></div>
        <div class="page-doc__inner">
          <section class="ed-hero">
            <h1 class="ed-hero__title">${esc(t(cfg.about.heroTitle))}</h1>
          </section>

          <section class="about-grid">
            <div class="holo-wrap">
              <div class="holo-card js-holo">
                ${portraitHtml}
                <div class="holo-card__foil" aria-hidden="true"></div>
              </div>
            </div>
            <div>
              <p class="about-bio__lead">${esc(t(cfg.about.bioLead))}</p>
              <p class="about-bio__body">${esc(t(cfg.about.bioBody))}</p>
              <div class="about-stats" style="--stat-cols:${cfg.about.stats.length}">${statsHtml}</div>
            </div>
          </section>

          <section>
            <h2 class="section-subhead mono">${esc(t(cfg.about.faqHeading))}</h2>
            <div class="faq-list">${faqsHtml}</div>
          </section>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. CONTACT VIEW
  // ==========================================================================
  function renderContactContent() {
    const cvBtn = cfg.profile.cvUrl
      ? `<a class="btn btn--sm" href="${esc(cfg.profile.cvUrl)}" download target="_blank" rel="noopener noreferrer">
          ${esc(t(cfg.contact.downloadCvLabel))}
        </a>`
      : `<button type="button" class="btn btn--sm" data-action="download-cv-pending">
          ${esc(t(cfg.contact.downloadCvLabel))}
        </button>`;

    const socialBtns = cfg.socials
      .map(
        (s) => `
        <a class="btn btn--sm btn--ghost" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
          ${esc(s.label)} ↗
        </a>
      `
      )
      .join("");

    const phoneBox = cfg.profile.phone
      ? `
          <div class="contact-email-box">
            <div>
              <div class="mono" style="color:var(--muted);margin-bottom:6px;">
                ${esc(t(cfg.contact.phoneLabel))}
              </div>
              <a class="contact-email-box__addr" href="tel:${esc(cfg.profile.phone.replace(/\s+/g, ""))}">${esc(cfg.profile.phone)}</a>
            </div>
            <button type="button" class="btn" data-action="copy-phone">
              ${esc(t(cfg.contact.copyPhoneLabel))}
            </button>
          </div>
      `
      : "";

    return `
      <div class="page-doc">
        <div class="aurora-glow" aria-hidden="true"></div>
        <div class="page-doc__inner">
          <section class="ed-hero">
            <h1 class="ed-hero__title">${esc(t(cfg.contact.heroTitle))}</h1>
            <p class="ed-hero__lead">${esc(t(cfg.contact.heroLead))}</p>
          </section>

          <div class="contact-cards">
            <div class="contact-email-box">
              <div>
                <div class="mono" style="color:var(--muted);margin-bottom:6px;">
                  ${esc(t(cfg.contact.emailLabel))}
                </div>
                <div class="contact-email-box__addr">${esc(cfg.profile.email)}</div>
                <div class="contact-email-box__note">${esc(t(cfg.profile.availabilityNote))}</div>
              </div>
              <button type="button" class="btn" data-action="copy-email">
                ${esc(t(cfg.contact.copyEmailLabel))}
              </button>
            </div>
            ${phoneBox}
          </div>

          <div class="contact-socials">${cvBtn}${socialBtns}</div>
        </div>
      </div>
    `;
  }

  function renderWindowBody(id) {
    if (id === "work") return renderWorkContent();
    if (id === "index") return renderIndexContent();
    if (id === "about") return renderAboutContent();
    if (id === "contact") return renderContactContent();
    return "";
  }

  // ==========================================================================
  // DESKTOP FOLDERS, DOCK, MOBILE SHEET & SPOTLIGHT
  // ==========================================================================
  function renderDesktopFolders(positions) {
    const order = ["work", "index", "about", "contact"];
    const drifts = { work: 8, index: 6, about: 10, contact: 7 };
    return order
      .map((id) => {
        const w = cfg.windows[id];
        const pos = positions[id] || { x: 48, y: 80 };
        const drift = drifts[id] || 7;
        return `
          <button
            type="button"
            class="dicon"
            data-folder-id="${esc(id)}"
            data-drift="${drift}"
            style="--x:${pos.x}px; --y:${pos.y}px;"
            aria-label="${esc(t(w.windowTitle))}"
          >
            <span class="dicon__folder" aria-hidden="true">
              <span class="folder-back"></span>
              <span class="folder-sheets">
                <span class="folder-sheet folder-sheet--a"></span>
                <span class="folder-sheet folder-sheet--b"></span>
                <span class="folder-sheet folder-sheet--c"></span>
              </span>
              <span class="folder-front"></span>
            </span>
            <span class="dicon__label">${esc(t(w.folderLabel))}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderDock() {
    const appIds = ["work", "index", "about", "contact"];
    const appBtns = appIds
      .map((id) => {
        const w = cfg.windows[id];
        return `
          <button type="button" class="dock__btn" data-dock-app="${esc(id)}" data-action="dock-open" data-window-id="${esc(id)}" aria-label="${esc(t(w.windowTitle))}">
            ${ICONS[id]}
            <span class="dock__dot" aria-hidden="true"></span>
            <span class="dock__tip">${esc(t(w.windowTitle))}</span>
          </button>
        `;
      })
      .join("");

    const themeTip = state.theme === "dark" ? t(cfg.ui.dock.lightMode) : t(cfg.ui.dock.darkMode);
    const themeIcon = state.theme === "dark" ? ICONS.sun : ICONS.moon;

    const socialBtns = cfg.socials
      .map(
        (s) => `
        <a class="dock__btn" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}">
          ${ICONS[s.id] || ICONS.contact}
          <span class="dock__tip">${esc(s.label)}</span>
        </a>
      `
      )
      .join("");

    return `
      <div class="dock" role="toolbar" aria-label="Portfolio Dock">
        ${appBtns}
        <span class="dock__sep" aria-hidden="true"></span>
        <button type="button" class="dock__btn" data-action="open-spotlight" aria-label="${esc(t(cfg.ui.dock.spotlight))}">
          ${ICONS.search}
          <span class="dock__tip">${esc(t(cfg.ui.dock.spotlight))}</span>
        </button>
        <button type="button" class="dock__btn dock__btn--lang" data-action="toggle-lang" aria-label="${esc(t(cfg.ui.dock.language))}">
          ${state.lang.toUpperCase()}
          <span class="dock__tip">${esc(t(cfg.ui.dock.language))}</span>
        </button>
        <button type="button" class="dock__btn" data-action="toggle-theme" aria-label="${esc(themeTip)}">
          ${themeIcon}
          <span class="dock__tip">${esc(themeTip)}</span>
        </button>
        <span class="dock__sep" aria-hidden="true"></span>
        ${socialBtns}
      </div>
    `;
  }

  function renderMobileSheet() {
    const pages = ["work", "index", "about", "contact"];
    const tiles = pages
      .map((id) => {
        const w = cfg.windows[id];
        const active = state.activeMobilePage === id ? "is-active" : "";
        return `
          <button type="button" class="msheet__tile ${active}" data-action="mobile-nav" data-window-id="${esc(id)}">
            <span style="width:18px;height:18px;opacity:0.85;">${ICONS[id]}</span>
            <span class="msheet__tile-title">${esc(t(w.windowTitle))}</span>
            <span class="mono" style="color:var(--muted);">${esc(t(w.folderLabel))}</span>
          </button>
        `;
      })
      .join("");

    const socials = cfg.socials
      .map(
        (s) => `
        <a class="msheet__social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}">
          <span style="width:16px;height:16px;">${ICONS[s.id] || ICONS.contact}</span>
        </a>
      `
      )
      .join("");

    return `
      <div class="msheet__handle" aria-hidden="true"></div>
      <input
        type="search"
        class="msheet__search js-mobile-search"
        placeholder="${esc(t(cfg.ui.mobileSearchPlaceholder || cfg.ui.searchPlaceholder))}"
        aria-label="${esc(t(cfg.ui.mobileSearchPlaceholder || cfg.ui.searchPlaceholder))}"
      />
      <div class="msheet__grid">${tiles}</div>
      <div class="msheet__controls">
        <div class="msheet__seg" role="group" aria-label="Language">
          <button type="button" class="msheet__seg-btn ${state.lang === "vi" ? "is-active" : ""}" data-action="set-lang" data-lang="vi">VI</button>
          <button type="button" class="msheet__seg-btn ${state.lang === "en" ? "is-active" : ""}" data-action="set-lang" data-lang="en">EN</button>
        </div>
        <div class="msheet__seg" role="group" aria-label="Theme">
          <button type="button" class="msheet__seg-btn ${state.theme === "light" ? "is-active" : ""}" data-action="set-theme" data-theme="light">LIGHT</button>
          <button type="button" class="msheet__seg-btn ${state.theme === "dark" ? "is-active" : ""}" data-action="set-theme" data-theme="dark">DARK</button>
        </div>
      </div>
      <div class="msheet__socials">${socials}</div>
    `;
  }

  function getSpotlightEntries() {
    const entries = [];

    ["work", "index", "about", "contact"].forEach((id) => {
      const w = cfg.windows[id];
      entries.push({
        group: t(cfg.ui.quickActions.windowsSection),
        title: t(w.windowTitle),
        sub: t(w.folderLabel),
        badge: "WINDOW",
        cmd: { type: "open-window", id },
      });
    });

    cfg.work.projects.forEach((p) => {
      entries.push({
        group: t(cfg.ui.quickActions.projectsSection),
        title: t(p.title),
        sub: `${p.client} · ${p.year}`,
        badge: getCategoryName(p.category),
        cmd: { type: "open-project", id: p.id },
      });
    });

    cfg.index.categories.forEach((cat) => {
      cat.items.forEach((item) => {
        entries.push({
          group: t(cfg.ui.quickActions.indexSection),
          title: t(item.title),
          sub: t(cat.name),
          badge: t(item.type),
          cmd: { type: "open-index-item", id: item.id },
        });
      });
    });

    const qa = cfg.ui.quickActions;
    entries.push(
      { group: t(qa.sectionTitle), title: t(qa.toggleTheme), sub: state.theme.toUpperCase(), badge: "ACTION", cmd: { type: "toggle-theme" } },
      { group: t(qa.sectionTitle), title: t(qa.toggleLang), sub: state.lang.toUpperCase(), badge: "ACTION", cmd: { type: "toggle-lang" } },
      { group: t(qa.sectionTitle), title: t(qa.toggleSwag), sub: state.swag ? "ON" : "OFF", badge: "ACTION", cmd: { type: "toggle-swag" } },
      { group: t(qa.sectionTitle), title: t(qa.copyEmail), sub: cfg.profile.email, badge: "COPY", cmd: { type: "copy-email" } },
      { group: t(qa.sectionTitle), title: t(qa.tileWindows), sub: "Desktop OS", badge: "LAYOUT", cmd: { type: "cascade-all" } },
      { group: t(qa.sectionTitle), title: t(qa.closeAll), sub: "Desktop OS", badge: "LAYOUT", cmd: { type: "close-all" } }
    );

    return entries;
  }

  function renderSpotlightResults(query, selectedIdx) {
    const q = (query || "").trim().toLowerCase();
    const all = getSpotlightEntries();
    const filtered = q
      ? all.filter(
          (e) =>
            e.title.toLowerCase().includes(q) ||
            e.sub.toLowerCase().includes(q) ||
            e.badge.toLowerCase().includes(q)
        )
      : all;

    if (!filtered.length) {
      return {
        items: [],
        html: `<div class="spot__empty">${esc(t(cfg.ui.noResults))}</div>`,
      };
    }

    let html = "";
    let lastGroup = "";
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="spot__group-label mono">${esc(item.group)}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button type="button" class="spot__item ${idx === selectedIdx ? "is-selected" : ""}" data-spot-idx="${idx}">
          <div>
            <div class="spot__item-title">${esc(item.title)}</div>
            <div class="spot__item-sub">${esc(item.sub)}</div>
          </div>
          <span class="spot__item-badge mono">${esc(item.badge)}</span>
        </button>
      `;
    });

    return { items: filtered, html };
  }

  OS.ICONS = ICONS;
  OS.getClockSnapshot = getClockSnapshot;
  OS.renderWindowBody = renderWindowBody;
  OS.renderDesktopFolders = renderDesktopFolders;
  OS.renderDock = renderDock;
  OS.renderMobileSheet = renderMobileSheet;
  OS.renderSpotlightResults = renderSpotlightResults;
})();
