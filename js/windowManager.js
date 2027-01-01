/* ==========================================================================
   DESKTOP OS WINDOW MANAGER
   Handles multi-window stacking, dragging, 8-directional resizing,
   minimize/maximize/close, viewport clamping, and Dock/Folder status sync.
   ========================================================================== */

(function () {
  const OS = window.PortfolioOS;
  const { cfg, t, esc } = OS;

  const MIN_W = 390;
  const MIN_H = 340;
  const DOCK_CLEARANCE = 96;
  const TOP_MARGIN = 54;
  const SIDE_MARGIN = 16;

  const ids = ["work", "index", "about", "contact"];
  const windows = {};
  let zTop = 40;
  let activeId = null;

  function getCascadeOffset(id, fallbackIdx) {
    const def = cfg.settings.defaultOpenWindow;
    if (!def || !ids.includes(def)) return fallbackIdx;
    const ordered = [def, ...ids.filter((k) => k !== def)];
    return ordered.indexOf(id);
  }

  function computeInitialRect(id, indexOffset) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const spec = cfg.windows[id];

    // Keep clean breathing room for left/right desktop folders on wide screens
    const folderClearance = vw >= 1280 ? 360 : 220;
    const maxW = Math.max(MIN_W, vw - folderClearance);
    const maxH = Math.max(MIN_H, vh - DOCK_CLEARANCE - TOP_MARGIN - 8);
    const w = Math.min(spec.defaultSize.w, maxW);
    const h = Math.min(spec.defaultSize.h, maxH);

    // Exact center for Work (0), gentle cascade for subsequent windows, strictly above Dock
    const stepX = indexOffset * 18;
    const stepY = indexOffset * 14;
    const baseX = Math.round((vw - w) / 2) + stepX;
    const centeredY = Math.round(TOP_MARGIN + (vh - DOCK_CLEARANCE - TOP_MARGIN - h) / 2) + stepY;
    const maxAllowedY = Math.max(TOP_MARGIN, vh - DOCK_CLEARANCE - h);
    const baseY = Math.max(TOP_MARGIN, Math.min(centeredY, maxAllowedY));

    return clampRect({ x: baseX, y: baseY, w, h });
  }

  function clampRect(rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxW = Math.max(MIN_W, vw - SIDE_MARGIN * 2);
    const maxH = Math.max(MIN_H, vh - DOCK_CLEARANCE - TOP_MARGIN);

    const w = Math.max(MIN_W, Math.min(rect.w, maxW));
    const h = Math.max(MIN_H, Math.min(rect.h, maxH));
    const x = Math.max(SIDE_MARGIN, Math.min(rect.x, vw - w - SIDE_MARGIN));
    const maxY = Math.max(TOP_MARGIN, vh - DOCK_CLEARANCE - h);
    const y = Math.max(TOP_MARGIN, Math.min(rect.y, maxY));

    return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
  }

  function applyRect(winObj) {
    const el = winObj.el;
    if (!el) return;

    if (winObj.maximized) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      el.style.left = `${SIDE_MARGIN}px`;
      el.style.top = `${TOP_MARGIN}px`;
      el.style.width = `${Math.max(MIN_W, vw - SIDE_MARGIN * 2)}px`;
      el.style.height = `${Math.max(MIN_H, vh - DOCK_CLEARANCE - TOP_MARGIN)}px`;
    } else {
      el.style.left = `${winObj.rect.x}px`;
      el.style.top = `${winObj.rect.y}px`;
      el.style.width = `${winObj.rect.w}px`;
      el.style.height = `${winObj.rect.h}px`;
    }
    el.style.zIndex = String(winObj.z);
  }

  function syncIndicators() {
    ids.forEach((id) => {
      const w = windows[id];
      if (!w) return;
      const dockBtn = document.querySelector(`[data-dock-app="${id}"]`);
      if (dockBtn) {
        dockBtn.classList.toggle("is-open", w.open && !w.minimized);
        dockBtn.classList.toggle("is-minimized", w.open && w.minimized);
      }
      const folder = document.querySelector(`[data-folder-id="${id}"]`);
      if (folder) {
        folder.classList.toggle("is-open", w.open && !w.minimized && activeId === id);
      }
      if (w.el) {
        w.el.classList.toggle("is-active", activeId === id);
        w.el.classList.toggle("is-closed", !w.open);
        w.el.classList.toggle("is-minimized", w.open && w.minimized);
        w.el.classList.toggle("is-maximized", w.maximized);
      }
    });
  }

  function focus(id) {
    const w = windows[id];
    if (!w || !w.open) return;
    zTop += 1;
    w.z = zTop;
    activeId = id;
    applyRect(w);
    syncIndicators();
  }

  function open(id) {
    const w = windows[id];
    if (!w) return;
    w.open = true;
    w.minimized = false;
    w.rect = clampRect(w.rect);
    focus(id);
  }

  function close(id) {
    const w = windows[id];
    if (!w) return;
    w.open = false;
    w.minimized = false;
    w.maximized = false;
    if (activeId === id) {
      activeId = findTopOpenWindow(id);
    }
    syncIndicators();
  }

  function minimize(id) {
    const w = windows[id];
    if (!w || !w.open) return;
    w.minimized = true;
    if (activeId === id) {
      activeId = findTopOpenWindow(id);
    }
    syncIndicators();
  }

  function toggleMaximize(id) {
    const w = windows[id];
    if (!w || !w.open) return;
    w.maximized = !w.maximized;
    focus(id);
  }

  function toggleFromDock(id) {
    const w = windows[id];
    if (!w) return;
    if (!w.open || w.minimized) {
      open(id);
    } else if (activeId === id) {
      minimize(id);
    } else {
      focus(id);
    }
  }

  function findTopOpenWindow(excludeId) {
    let best = null;
    let bestZ = -1;
    ids.forEach((id) => {
      if (id === excludeId) return;
      const w = windows[id];
      if (w && w.open && !w.minimized && w.z > bestZ) {
        bestZ = w.z;
        best = id;
      }
    });
    return best;
  }

  function cascadeAll() {
    ids.forEach((id, idx) => {
      const w = windows[id];
      if (!w) return;
      w.maximized = false;
      w.open = true;
      w.minimized = false;
      w.rect = computeInitialRect(id, idx);
      zTop += 1;
      w.z = zTop;
      activeId = id;
      applyRect(w);
    });
    syncIndicators();
  }

  function closeAll() {
    ids.forEach((id) => {
      const w = windows[id];
      if (!w) return;
      w.open = false;
      w.minimized = false;
      w.maximized = false;
    });
    activeId = null;
    syncIndicators();
  }

  function renderWindowContent(id, preserveScroll) {
    const w = windows[id];
    if (!w || !w.scrollEl) return;
    const prevTop = preserveScroll ? w.scrollEl.scrollTop : 0;
    w.scrollEl.innerHTML = OS.renderWindowBody(id);
    if (preserveScroll) {
      w.scrollEl.scrollTop = prevTop;
    } else {
      w.scrollEl.scrollTop = 0;
    }
    if (w.titleEl) {
      w.titleEl.textContent = t(cfg.windows[id].windowTitle);
    }
    if (w.el) {
      w.el.setAttribute("aria-label", t(cfg.windows[id].windowTitle));
    }
  }

  function renderAllWindows(preserveScroll) {
    ids.forEach((id) => renderWindowContent(id, preserveScroll));
  }

  function attachWindowPointerHandlers(winObj) {
    const el = winObj.el;
    const bar = el.querySelector(".win__bar");

    // Focus on any pointerdown inside window
    el.addEventListener("pointerdown", () => {
      if (activeId !== winObj.id) focus(winObj.id);
    });

    // Double-click titlebar to maximize/restore
    bar.addEventListener("dblclick", (e) => {
      if (e.target.closest(".win__lights")) return;
      toggleMaximize(winObj.id);
    });

    // Drag window by titlebar
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.preventDefault();
      focus(winObj.id);

      let startX = e.clientX;
      let startY = e.clientY;

      // If maximized, smoothly restore centered under pointer
      if (winObj.maximized) {
        const ratio = Math.min(0.85, Math.max(0.15, e.clientX / window.innerWidth));
        winObj.maximized = false;
        winObj.rect.x = Math.round(e.clientX - winObj.rect.w * ratio);
        winObj.rect.y = Math.max(TOP_MARGIN, e.clientY - 20);
        applyRect(winObj);
        syncIndicators();
      }

      const origX = winObj.rect.x;
      const origY = winObj.rect.y;
      el.classList.add("is-dragging");

      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        winObj.rect.x = Math.max(-winObj.rect.w + 120, Math.min(origX + dx, vw - 120));
        winObj.rect.y = Math.max(TOP_MARGIN, Math.min(origY + dy, vh - DOCK_CLEARANCE - 44));
        applyRect(winObj);
      }

      function onUp() {
        el.classList.remove("is-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    // 8-Directional Resize Handles
    el.querySelectorAll(".win__rz").forEach((handle) => {
      handle.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || winObj.maximized) return;
        e.preventDefault();
        e.stopPropagation();
        focus(winObj.id);

        const dir = handle.dataset.dir;
        const startX = e.clientX;
        const startY = e.clientY;
        const orig = { ...winObj.rect };
        el.classList.add("is-resizing");

        function onMove(ev) {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          let { x, y, w, h } = orig;

          if (dir.includes("e")) w = orig.w + dx;
          if (dir.includes("s")) h = orig.h + dy;
          if (dir.includes("w")) {
            const nextW = Math.max(MIN_W, orig.w - dx);
            x = orig.x + (orig.w - nextW);
            w = nextW;
          }
          if (dir.includes("n")) {
            const maxTop = orig.y + orig.h - MIN_H;
            const nextY = Math.max(TOP_MARGIN, Math.min(orig.y + dy, maxTop));
            h = orig.h + (orig.y - nextY);
            y = nextY;
          }

          winObj.rect = clampRect({ x, y, w, h });
          applyRect(winObj);
        }

        function onUp() {
          el.classList.remove("is-resizing");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        }

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    });
  }

  function mount(container) {
    container.innerHTML = "";
    const handlesHtml = ["n", "s", "e", "w", "nw", "ne", "sw", "se"]
      .map((dir) => `<div class="win__rz win__rz--${dir}" data-dir="${dir}"></div>`)
      .join("");

    ids.forEach((id, idx) => {
      const el = document.createElement("section");
      el.className = "os-window is-closed";
      el.dataset.windowId = id;
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", t(cfg.windows[id].windowTitle));

      el.innerHTML = `
        <div class="win__bar">
          <div class="win__lights">
            <button type="button" class="win__light win__light--close" data-win-ctl="close" data-window-id="${esc(id)}" aria-label="Close">×</button>
            <button type="button" class="win__light win__light--min" data-win-ctl="min" data-window-id="${esc(id)}" aria-label="Minimize">–</button>
            <button type="button" class="win__light win__light--max" data-win-ctl="max" data-window-id="${esc(id)}" aria-label="Maximize">+</button>
          </div>
          <div class="win__title">${esc(t(cfg.windows[id].windowTitle))}</div>
        </div>
        <div class="win__scroll"></div>
        ${handlesHtml}
      `;

      container.appendChild(el);

      const winObj = {
        id,
        el,
        scrollEl: el.querySelector(".win__scroll"),
        titleEl: el.querySelector(".win__title"),
        rect: computeInitialRect(id, getCascadeOffset(id, idx)),
        open: false,
        minimized: false,
        maximized: false,
        z: 40 + idx,
      };

      windows[id] = winObj;
      applyRect(winObj);
      attachWindowPointerHandlers(winObj);
    });

    renderAllWindows(false);

    if (cfg.settings.defaultOpenWindow && windows[cfg.settings.defaultOpenWindow]) {
      open(cfg.settings.defaultOpenWindow);
    } else {
      syncIndicators();
    }

    window.addEventListener("resize", () => {
      ids.forEach((id) => {
        const w = windows[id];
        if (!w) return;
        if (!w.maximized) {
          w.rect = clampRect(w.rect);
        }
        applyRect(w);
      });
    });
  }

  OS.WindowManager = {
    mount,
    open,
    close,
    minimize,
    toggleMaximize,
    toggleFromDock,
    focus,
    cascadeAll,
    closeAll,
    renderWindowContent,
    renderAllWindows,
    syncIndicators,
  };
})();
