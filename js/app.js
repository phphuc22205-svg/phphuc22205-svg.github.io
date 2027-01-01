/* ==========================================================================
   APPLICATION BOOTSTRAP, EVENT DELEGATION & SPOTLIGHT CONTROLLER
   ========================================================================== */

(function () {
  const OS = window.PortfolioOS;
  const { cfg, state, t } = OS;

  let spotItems = [];
  let spotSelected = 0;

  function isDesktopViewport() {
    return window.matchMedia("(min-width: 1024px)").matches;
  }

  function renderDesktopChrome() {
    const foldersEl = document.getElementById("desktop-icons");
    if (foldersEl) {
      const positions = OS.Interactions.initFolderPositions();
      foldersEl.innerHTML = OS.renderDesktopFolders(positions);
      OS.Interactions.bindDesktopFolders(foldersEl);
      OS.Interactions.syncDesktopParallax();
    }

    const dockWrap = document.getElementById("dock-wrap");
    if (dockWrap) {
      dockWrap.innerHTML = OS.renderDock();
    }

    const hintEl = document.getElementById("desktop-hint");
    if (hintEl) hintEl.textContent = t(cfg.ui.desktopHint);

    const brandBadge = document.getElementById("desktop-brand");
    if (brandBadge) {
      brandBadge.setAttribute("aria-label", `${cfg.profile.user} · ${t(cfg.profile.inboxStatus)}`);
    }

    const statusLoc = document.getElementById("desktop-status-loc");
    if (statusLoc) statusLoc.textContent = t(cfg.profile.location);

    OS.WindowManager.syncIndicators();
  }

  function renderMobileShell(preserveScroll) {
    const contentEl = document.getElementById("mobile-content");
    if (contentEl) {
      const prevY = preserveScroll ? window.scrollY : 0;
      contentEl.innerHTML = OS.renderWindowBody(state.activeMobilePage);
      if (preserveScroll) {
        window.scrollTo(0, prevY);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    const sheetEl = document.getElementById("mobile-sheet");
    if (sheetEl) {
      sheetEl.innerHTML = OS.renderMobileSheet();
    }

    const pillLabel = document.getElementById("mobile-pill-label");
    if (pillLabel) {
      pillLabel.textContent = t(cfg.windows[state.activeMobilePage].folderLabel);
    }

    const brandEl = document.getElementById("mobile-brand");
    if (brandEl) {
      brandEl.setAttribute("aria-label", cfg.profile.user);
    }
  }

  function rerenderAll(preserveScroll = true) {
    OS.applySystemClasses();
    if (OS.Interactions && OS.Interactions.refreshCustomCursor) {
      OS.Interactions.refreshCustomCursor();
    }
    renderDesktopChrome();
    OS.WindowManager.renderAllWindows(preserveScroll);
    renderMobileShell(preserveScroll);
    if (state.spotlightOpen) {
      updateSpotlightUI();
    }
  }

  function openSection(id) {
    if (isDesktopViewport()) {
      OS.WindowManager.open(id);
    } else {
      state.activeMobilePage = id;
      closeMobileSheet();
      renderMobileShell(false);
    }
  }

  // ==========================================================================
  // MOBILE BOTTOM SHEET
  // ==========================================================================
  function openMobileSheet() {
    state.mobileSheetOpen = true;
    document.getElementById("mobile-sheet-backdrop")?.classList.add("is-open");
    document.getElementById("mobile-sheet")?.classList.add("is-open");
  }

  function closeMobileSheet() {
    state.mobileSheetOpen = false;
    document.getElementById("mobile-sheet-backdrop")?.classList.remove("is-open");
    document.getElementById("mobile-sheet")?.classList.remove("is-open");
  }

  // ==========================================================================
  // SPOTLIGHT COMMAND PALETTE
  // ==========================================================================
  function openSpotlight(initialQuery = "") {
    state.spotlightOpen = true;
    spotSelected = 0;
    const modal = document.getElementById("spotlight");
    const input = document.getElementById("spotlight-input");
    if (!modal || !input) return;

    input.placeholder = t(cfg.ui.searchPlaceholder);
    input.value = initialQuery;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    updateSpotlightUI();
    window.setTimeout(() => input.focus(), 20);
  }

  function closeSpotlight() {
    state.spotlightOpen = false;
    const modal = document.getElementById("spotlight");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function updateSpotlightUI() {
    const input = document.getElementById("spotlight-input");
    const listEl = document.getElementById("spotlight-results");
    if (!input || !listEl) return;

    const res = OS.renderSpotlightResults(input.value, spotSelected);
    spotItems = res.items;
    if (spotSelected >= spotItems.length) spotSelected = Math.max(0, spotItems.length - 1);
    listEl.innerHTML = OS.renderSpotlightResults(input.value, spotSelected).html;
  }

  function executeSpotlightCommand(cmd) {
    closeSpotlight();
    if (!cmd) return;

    switch (cmd.type) {
      case "open-window":
        openSection(cmd.id);
        break;
      case "open-project":
        state.activeProjectId = cmd.id;
        state.activeVideoIdx = 0;
        OS.WindowManager.renderWindowContent("work", false);
        openSection("work");
        if (!isDesktopViewport()) renderMobileShell(false);
        break;
      case "open-index-item":
        state.expandedIndexIds.add(cmd.id);
        OS.WindowManager.renderWindowContent("index", false);
        openSection("index");
        if (!isDesktopViewport()) renderMobileShell(false);
        break;
      case "toggle-theme":
        OS.setTheme(state.theme === "dark" ? "light" : "dark");
        rerenderAll(true);
        break;
      case "toggle-lang":
        OS.setLang(state.lang === "vi" ? "en" : "vi");
        rerenderAll(true);
        break;
      case "toggle-swag":
        OS.setSwag(!state.swag);
        rerenderAll(true);
        break;
      case "copy-email":
        OS.copyToClipboard(cfg.profile.email).then(() => {
          OS.showToast(`${t(cfg.contact.copiedLabel)} · ${cfg.profile.email}`);
        });
        break;
      case "cascade-all":
        if (isDesktopViewport()) OS.WindowManager.cascadeAll();
        break;
      case "close-all":
        if (isDesktopViewport()) OS.WindowManager.closeAll();
        break;
      default:
        break;
    }
  }

  // ==========================================================================
  // GLOBAL EVENT DELEGATION
  // ==========================================================================
  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Traffic light controls
      const winCtl = e.target.closest("[data-win-ctl]");
      if (winCtl) {
        const id = winCtl.dataset.windowId;
        const action = winCtl.dataset.winCtl;
        if (action === "close") OS.WindowManager.close(id);
        if (action === "min") OS.WindowManager.minimize(id);
        if (action === "max") OS.WindowManager.toggleMaximize(id);
        return;
      }

      // Spotlight result click
      const spotItem = e.target.closest("[data-spot-idx]");
      if (spotItem) {
        const idx = Number(spotItem.dataset.spotIdx);
        if (spotItems[idx]) executeSpotlightCommand(spotItems[idx].cmd);
        return;
      }

      // Spotlight backdrop click
      if (e.target.id === "spotlight") {
        closeSpotlight();
        return;
      }

      // Mobile sheet backdrop click
      if (e.target.id === "mobile-sheet-backdrop") {
        closeMobileSheet();
        return;
      }

      const trigger = e.target.closest("[data-action]");
      if (!trigger) return;
      const action = trigger.dataset.action;

      switch (action) {
        case "dock-open":
          OS.WindowManager.toggleFromDock(trigger.dataset.windowId);
          break;
        case "open-spotlight":
          openSpotlight();
          break;
        case "toggle-lang":
          OS.setLang(state.lang === "vi" ? "en" : "vi");
          rerenderAll(true);
          OS.showToast(state.lang === "vi" ? "NGÔN NGỮ : TIẾNG VIỆT" : "LANGUAGE : ENGLISH");
          break;
        case "set-lang":
          OS.setLang(trigger.dataset.lang);
          rerenderAll(true);
          break;
        case "toggle-theme":
          OS.setTheme(state.theme === "dark" ? "light" : "dark");
          rerenderAll(true);
          break;
        case "set-theme":
          OS.setTheme(trigger.dataset.theme);
          rerenderAll(true);
          break;
        case "toggle-swag":
          OS.setSwag(!state.swag);
          rerenderAll(true);
          OS.showToast(state.swag ? "SWAG : ON" : "SWAG : OFF");
          break;
        case "work-filter":
          state.workFilter = trigger.dataset.filter || "all";
          state.activeProjectId = null;
          state.activeVideoIdx = 0;
          OS.WindowManager.renderWindowContent("work", false);
          if (!isDesktopViewport() && state.activeMobilePage === "work") renderMobileShell(false);
          break;
        case "open-project":
          state.activeProjectId = trigger.dataset.projectId;
          state.activeVideoIdx = 0;
          OS.WindowManager.renderWindowContent("work", false);
          if (!isDesktopViewport() && state.activeMobilePage === "work") renderMobileShell(false);
          break;
        case "close-project":
          state.activeProjectId = null;
          state.activeVideoIdx = 0;
          OS.WindowManager.renderWindowContent("work", false);
          if (!isDesktopViewport() && state.activeMobilePage === "work") renderMobileShell(false);
          break;
        case "select-video":
          state.activeVideoIdx = Number(trigger.dataset.videoIdx) || 0;
          OS.WindowManager.renderWindowContent("work", true);
          if (!isDesktopViewport() && state.activeMobilePage === "work") renderMobileShell(true);
          window.setTimeout(() => {
            const container = isDesktopViewport()
              ? document.querySelector('[data-window-id="work"]')
              : document.getElementById("mobile-content");
            const vid = container && container.querySelector(".js-stage-video");
            if (vid && typeof vid.play === "function") {
              vid.play().catch(() => {});
            }
          }, 30);
          break;
        case "toggle-index-row": {
          const itemId = trigger.dataset.itemId;
          if (state.expandedIndexIds.has(itemId)) {
            state.expandedIndexIds.delete(itemId);
          } else {
            state.expandedIndexIds.add(itemId);
          }
          OS.WindowManager.renderWindowContent("index", true);
          if (!isDesktopViewport() && state.activeMobilePage === "index") renderMobileShell(true);
          break;
        }
        case "inquire-scope": {
          const label = trigger.dataset.scopeLabel || "";
          openSection("contact");
          if (label) {
            window.setTimeout(() => {
              document.querySelectorAll(".js-contact-form textarea[name='message']").forEach((ta) => {
                if (!ta.value.trim()) {
                  ta.value =
                    state.lang === "vi"
                      ? `Xin chào, tôi muốn trao đổi thêm về hạng mục: ${label}.`
                      : `Hi, I'd love to discuss: ${label}.`;
                }
              });
            }, 60);
          }
          break;
        }
        case "toggle-faq": {
          const idx = Number(trigger.dataset.faqIdx);
          if (state.openFaqIds.has(idx)) {
            state.openFaqIds.delete(idx);
          } else {
            state.openFaqIds.add(idx);
          }
          OS.WindowManager.renderWindowContent("about", true);
          if (!isDesktopViewport() && state.activeMobilePage === "about") renderMobileShell(true);
          break;
        }
        case "copy-email":
          OS.copyToClipboard(cfg.profile.email).then(() => {
            OS.showToast(`${t(cfg.contact.copiedLabel)} · ${cfg.profile.email}`);
            trigger.textContent = t(cfg.contact.copiedLabel);
            window.setTimeout(() => {
              trigger.textContent = t(cfg.contact.copyEmailLabel);
            }, 1800);
          });
          break;
        case "copy-phone":
          OS.copyToClipboard(cfg.profile.phone).then(() => {
            OS.showToast(`${t(cfg.contact.copiedLabel)} · ${cfg.profile.phone}`);
            trigger.textContent = t(cfg.contact.copiedLabel);
            window.setTimeout(() => {
              trigger.textContent = t(cfg.contact.copyPhoneLabel);
            }, 1800);
          });
          break;
        case "download-cv-pending":
          OS.showToast(t(cfg.contact.cvPendingNotice));
          break;
        case "select-scope":
          state.selectedContactScope = trigger.dataset.scopeId;
          OS.WindowManager.renderWindowContent("contact", true);
          if (!isDesktopViewport() && state.activeMobilePage === "contact") renderMobileShell(true);
          break;
        case "open-mobile-sheet":
          if (state.mobileSheetOpen) closeMobileSheet();
          else openMobileSheet();
          break;
        case "mobile-nav":
          state.activeProjectId = null;
          state.activeVideoIdx = 0;
          openSection(trigger.dataset.windowId);
          break;
        case "mobile-home":
          state.activeProjectId = null;
          state.activeVideoIdx = 0;
          openSection(cfg.settings.defaultOpenWindow || "about");
          break;
        default:
          break;
      }
    });

    // Contact form submit
    document.addEventListener("submit", (e) => {
      const form = e.target.closest(".js-contact-form");
      if (!form) return;
      e.preventDefault();

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const message = String(fd.get("message") || "").trim();
      const feedback = form.querySelector(".js-contact-feedback");

      if (!name || !email || !message) {
        if (feedback) {
          feedback.textContent =
            state.lang === "vi"
              ? "Vui lòng điền đầy đủ Tên, Email và Mô tả ngắn."
              : "Please complete your name, email, and project brief.";
          feedback.classList.add("is-visible");
        }
        return;
      }

      const scopeObj = (cfg.contact.scopes || []).find((s) => s.id === state.selectedContactScope);
      const scopeName = scopeObj ? t(scopeObj.label) : "Portfolio Inquiry";

      if (cfg.profile.formEndpoint) {
        fetch(cfg.profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, scope: scopeName, message }),
        })
          .then(() => {
            if (feedback) {
              feedback.textContent = t(cfg.contact.form.sentWebhookFeedback);
              feedback.classList.add("is-visible");
            }
            form.reset();
          })
          .catch(() => {
            openMailtoFallback(name, email, scopeName, message, feedback);
          });
      } else {
        openMailtoFallback(name, email, scopeName, message, feedback);
      }
    });

    // Spotlight input & keyboard controls
    const spotInput = document.getElementById("spotlight-input");
    if (spotInput) {
      spotInput.addEventListener("input", () => {
        spotSelected = 0;
        updateSpotlightUI();
      });
    }

    // Mobile search bar opens Spotlight cleanly
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (state.spotlightOpen) closeSpotlight();
        else openSpotlight();
        return;
      }

      if (e.key === "Escape") {
        if (state.spotlightOpen) {
          closeSpotlight();
        } else if (state.mobileSheetOpen) {
          closeMobileSheet();
        } else if (state.activeProjectId) {
          state.activeProjectId = null;
          state.activeVideoIdx = 0;
          OS.WindowManager.renderWindowContent("work", false);
          if (!isDesktopViewport()) renderMobileShell(false);
        }
        return;
      }

      if (state.spotlightOpen && spotItems.length) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          spotSelected = (spotSelected + 1) % spotItems.length;
          updateSpotlightUI();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          spotSelected = (spotSelected - 1 + spotItems.length) % spotItems.length;
          updateSpotlightUI();
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (spotItems[spotSelected]) executeSpotlightCommand(spotItems[spotSelected].cmd);
        }
      }
    });

    // Mobile sheet search delegates to Spotlight on Enter/focus typing
    document.addEventListener("input", (e) => {
      if (e.target.classList.contains("js-mobile-search") && e.target.value.trim()) {
        const val = e.target.value;
        e.target.value = "";
        closeMobileSheet();
        openSpotlight(val);
      }
    });

    // Re-clamp folders & re-evaluate cursor capability on resize
    window.addEventListener("resize", () => {
      OS.applySystemClasses();
      const foldersEl = document.getElementById("desktop-icons");
      if (foldersEl && isDesktopViewport()) {
        Object.keys(OS.Interactions.folderPositions).forEach((id) => {
          const p = OS.Interactions.folderPositions[id];
          OS.Interactions.folderPositions[id] = OS.Interactions.clampFolderPosition(p.x, p.y);
          const el = foldersEl.querySelector(`[data-folder-id="${id}"]`);
          if (el) {
            el.style.setProperty("--x", `${OS.Interactions.folderPositions[id].x}px`);
            el.style.setProperty("--y", `${OS.Interactions.folderPositions[id].y}px`);
          }
        });
      }
    });
  }

  function openMailtoFallback(name, email, scopeName, message, feedback) {
    const subject = encodeURIComponent(`[${scopeName}] Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nScope: ${scopeName}\n\n${message}`);
    window.location.href = `mailto:${cfg.profile.email}?subject=${subject}&body=${body}`;
    if (feedback) {
      feedback.textContent = t(cfg.contact.form.sentFeedback);
      feedback.classList.add("is-visible");
    }
  }

  function bootstrap() {
    OS.applySystemClasses();

    const emblem = document.getElementById("desktop-emblem");
    if (emblem && !cfg.settings.showDesktopEmblem) {
      emblem.style.display = "none";
    }

    const winLayer = document.getElementById("windows-layer");
    if (winLayer) {
      OS.WindowManager.mount(winLayer);
    }

    renderDesktopChrome();
    renderMobileShell(false);
    OS.Interactions.initCustomCursor();
    OS.Interactions.initClickBurst();
    OS.Interactions.initDesktopParallax();
    OS.Interactions.initHoloCards();
    OS.Interactions.startClock();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
