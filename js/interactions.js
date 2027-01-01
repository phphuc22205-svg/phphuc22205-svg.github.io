/* ==========================================================================
   MICRO-INTERACTIONS
   - Draggable Desktop Folders (click-to-open vs drag-to-arrange)
   - Custom High-Contrast SVG Arrow Cursor
   - 3D Holographic Portrait Tilt
   - Subtle Center Emblem Cursor-Tracking Eyes
   - Live Ticking Local Clock
   ========================================================================== */

(function () {
  const OS = window.PortfolioOS;
  const { state } = OS;

  const folderPositions = {};

  function computeDefaultFolderPositions() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cx = vw * 0.5;
    const cy = vh * 0.48;
    const rx = Math.min(vw * 0.28, 370);
    const ry = Math.min(vh * 0.25, 225);
    const halfW = 56;
    const halfH = 55;

    return {
      work: clampFolderPosition(cx - rx * 1.08 - halfW, cy - ry * 0.58 - halfH),
      index: clampFolderPosition(cx - rx * 0.74 - halfW, cy + ry * 0.9 - halfH),
      about: clampFolderPosition(cx + rx * 0.72 - halfW, cy - ry * 1.02 - halfH),
      contact: clampFolderPosition(cx + rx * 1.06 - halfW, cy + ry * 0.34 - halfH),
    };
  }

  function initFolderPositions() {
    const defaults = computeDefaultFolderPositions();
    Object.keys(defaults).forEach((k) => {
      if (!folderPositions[k]) folderPositions[k] = defaults[k];
    });
    return folderPositions;
  }

  function clampFolderPosition(x, y) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return {
      x: Math.max(14, Math.min(Math.round(x), vw - 122)),
      y: Math.max(54, Math.min(Math.round(y), vh - 190)),
    };
  }

  function bindDesktopFolders(container) {
    container.querySelectorAll(".dicon").forEach((el) => {
      const id = el.dataset.folderId;

      el.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        const orig = { ...(folderPositions[id] || { x: 48, y: 80 }) };
        const driftScale = parseFloat(el.dataset.drift) || 0;
        const startDrift = getDriftOffset(driftScale);
        let moved = false;

        function onMove(ev) {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (!moved && Math.hypot(dx, dy) > 6) {
            moved = true;
            el.classList.add("is-dragging");
          }
          if (moved) {
            const clamped = clampFolderPosition(orig.x + dx, orig.y + dy);
            folderPositions[id] = clamped;
            el.style.setProperty("--x", `${clamped.x}px`);
            el.style.setProperty("--y", `${clamped.y}px`);
          }
        }

        function onUp() {
          el.classList.remove("is-dragging");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          if (!moved) {
            OS.WindowManager.open(id);
          } else if (driftScale) {
            const endDrift = getDriftOffset(driftScale);
            const compensated = clampFolderPosition(
              folderPositions[id].x + (startDrift.x - endDrift.x),
              folderPositions[id].y + (startDrift.y - endDrift.y)
            );
            folderPositions[id] = compensated;
            el.style.setProperty("--x", `${compensated.x}px`);
            el.style.setProperty("--y", `${compensated.y}px`);
            el.style.translate = `${endDrift.x.toFixed(2)}px ${endDrift.y.toFixed(2)}px`;
          }
        }

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });

      // Keyboard activation
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          OS.WindowManager.open(id);
        }
      });
    });
  }

  let refreshCursorVisibility = function () {};

  function initCustomCursor() {
    const cursorEl = document.getElementById("custom-cursor");
    if (!cursorEl) return;

    const interactiveSel =
      "a[href], button:not(:disabled), summary, label, select, input[type='range'], [role='button'], .work-card, .dicon, .win__bar, .filter-pill, .scope-pill, .video-tab";
    const nativeOverrideSel = ".win__rz, textarea, input:not([type='range']), iframe, video, .video-stage__frame, .video-stage__video";

    let isHover = false;
    let isPressed = false;
    let visible = false;
    let lastX = -100;
    let lastY = -100;
    let hasPointer = false;

    function syncCursorState() {
      let mode = "rest";
      if (isPressed && isHover) mode = "press-hover";
      else if (isPressed) mode = "press";
      else if (isHover) mode = "hover";
      cursorEl.dataset.state = mode;
      cursorEl.dataset.show = visible ? "true" : "false";
    }

    function updateTargetContext(target) {
      if (!target || !target.closest) {
        isHover = false;
        cursorEl.removeAttribute("data-on");
        return false;
      }

      if (target.closest(nativeOverrideSel)) {
        return true; // Hide custom cursor so native text/resize cursor shows
      }

      isHover = Boolean(target.closest(interactiveSel));
      if (target.closest(".dicon")) {
        cursorEl.dataset.on = "folder";
      } else {
        cursorEl.removeAttribute("data-on");
      }
      return false;
    }

    refreshCursorVisibility = function () {
      if (!state.swag || !hasPointer) {
        visible = false;
        isPressed = false;
        syncCursorState();
        return;
      }
      cursorEl.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
      const target = document.elementFromPoint(lastX, lastY);
      const hideForNative = updateTargetContext(target);
      visible = !hideForNative;
      syncCursorState();
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") {
          visible = false;
          syncCursorState();
          return;
        }
        lastX = e.clientX;
        lastY = e.clientY;
        hasPointer = true;
        cursorEl.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;

        if (!state.swag) {
          visible = false;
          syncCursorState();
          return;
        }
        const hideForNative = updateTargetContext(e.target);
        visible = !hideForNative;
        syncCursorState();
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "touch") return;
        lastX = e.clientX;
        lastY = e.clientY;
        hasPointer = true;
        cursorEl.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
        if (!state.swag || e.button !== 0) return;
        isPressed = true;
        const hideForNative = updateTargetContext(e.target);
        visible = !hideForNative;
        syncCursorState();
      },
      true
    );

    window.addEventListener(
      "pointerup",
      () => {
        isPressed = false;
        syncCursorState();
      },
      true
    );

    window.addEventListener(
      "pointercancel",
      () => {
        isPressed = false;
        syncCursorState();
      },
      true
    );

    document.addEventListener("pointerleave", () => {
      visible = false;
      isPressed = false;
      syncCursorState();
    });

    window.addEventListener("blur", () => {
      visible = false;
      isPressed = false;
      syncCursorState();
    });
  }

  /* ========================================================================
     CLICK INK-DROPLET RADIAL BURST (60fps HTML5 Canvas)
     Spawns 3-4 organic curved tapered ink splash rays radiating outward from
     each primary click, smoothly retracting into fading droplets over 520ms.
     ======================================================================== */
  function initClickBurst() {
    const canvas = document.getElementById("click-burst-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DURATION = 520;
    const RETRACT_PHASE = 0.62;
    const BASE_DIAMETER = 6.5;
    const SEGMENTS = 8;

    let dpr = 1;
    let rafId = 0;
    const bursts = [];

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnBurst(x, y) {
      if (!state.swag) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const count = 3 + Math.round(Math.random()); // 3 or 4 organic splash rays
      const baseAngle = Math.random() * Math.PI * 2;
      const rays = [];

      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.7;
        rays.push({
          angle,
          length: 13 + Math.random() * 7,
          bend: (Math.random() - 0.5) * 2.4,
        });
      }

      bursts.push({ x, y, t0: performance.now(), rays });
      if (!rafId) {
        canvas.style.display = "block";
        resizeCanvas();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function drawTaperedRay(cx, cy, ray, progress) {
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const retract = Math.min(1, progress / RETRACT_PHASE);
      const fadeProgress = Math.max(0, (progress - RETRACT_PHASE) / (1 - RETRACT_PHASE));

      const rHead = 6 + easeOut * 17;
      const tailLen = ray.length * Math.pow(1 - retract, 1.6);
      const rTail = rHead + tailLen;
      const headWidth = BASE_DIAMETER * (1 - 0.3 * retract) * (1 - fadeProgress * fadeProgress);
      const alpha = 1 - fadeProgress;

      if (headWidth <= 0.15 || alpha <= 0.01) return;

      const cos = Math.cos(ray.angle);
      const sin = Math.sin(ray.angle);
      const px = -sin;
      const py = cos;

      const hx = cx + cos * rHead;
      const hy = cy + sin * rHead;
      const tx = cx + cos * rTail;
      const ty = cy + sin * rTail;

      const curBend = ray.bend * (1 - retract);
      const mx = (hx + tx) * 0.5 + px * curBend;
      const my = (hy + ty) * 0.5 + py * curBend;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();

      // Rounded droplet head
      ctx.arc(hx, hy, headWidth * 0.5, 0, Math.PI * 2);

      // Tapered curved splash tail along quadratic Bezier spine
      if (tailLen > 0.6) {
        const leftPts = [];
        const rightPts = [];

        for (let s = 0; s <= SEGMENTS; s++) {
          const u = s / SEGMENTS;
          const inv = 1 - u;

          // Quadratic Bezier point B(u)
          const bx = inv * inv * hx + 2 * inv * u * mx + u * u * tx;
          const by = inv * inv * hy + 2 * inv * u * my + u * u * ty;

          // Tangent B'(u)
          const dtx = 2 * inv * (mx - hx) + 2 * u * (tx - mx);
          const dty = 2 * inv * (my - hy) + 2 * u * (ty - my);
          const mag = Math.hypot(dtx, dty) || 1;
          const nx = -dty / mag;
          const ny = dtx / mag;

          const halfW = headWidth * 0.5 * Math.pow(1 - u, 0.85);
          leftPts.push([bx + nx * halfW, by + ny * halfW]);
          rightPts.push([bx - nx * halfW, by - ny * halfW]);
        }

        ctx.moveTo(leftPts[0][0], leftPts[0][1]);
        for (let i = 1; i < leftPts.length; i++) {
          ctx.lineTo(leftPts[i][0], leftPts[i][1]);
        }
        for (let i = rightPts.length - 1; i >= 0; i--) {
          ctx.lineTo(rightPts[i][0], rightPts[i][1]);
        }
        ctx.closePath();
      }

      ctx.fill("nonzero");
      ctx.restore();
    }

    function drawFrame(now) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      ctx.fillStyle = isDark ? "#ffffff" : "#000000";

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const progress = (now - b.t0) / DURATION;
        if (progress >= 1) {
          bursts.splice(i, 1);
          continue;
        }
        for (let j = 0; j < b.rays.length; j++) {
          drawTaperedRay(b.x, b.y, b.rays[j], progress);
        }
      }

      if (bursts.length > 0 && state.swag) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        bursts.length = 0;
        rafId = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        canvas.style.display = "none";
      }
    }

    window.addEventListener("resize", () => {
      if (rafId) resizeCanvas();
    });

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        spawnBurst(e.clientX, e.clientY);
      },
      true
    );
  }

  /* ========================================================================
     MULTI-DEPTH DESKTOP PARALLAX & SMOOTH LERPED OWL EYES
     Folders drift WITH the cursor at distinct depths (+6..+10px);
     Center Night Owl emblem drifts OPPOSITE (-9px) for layered depth;
     Owl pupils independently track cursor with snappier rAF easing.
     ======================================================================== */
  let syncParallaxFn = function () {};
  let getDriftOffset = function () {
    return { x: 0, y: 0 };
  };

  function initDesktopParallax() {
    const DRIFT_LERP = 0.06;
    const EYE_LERP = 0.1;
    const eyeState = new WeakMap();

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let mouseX = null;
    let mouseY = null;
    let rafId = 0;

    function isReducedMotion() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function applyDriftNow() {
      if (isReducedMotion()) return;
      document.querySelectorAll("[data-drift]").forEach((el) => {
        if (el.classList.contains("is-dragging")) return;
        const d = parseFloat(el.dataset.drift);
        if (!d) return;
        el.style.translate = `${(curX * d).toFixed(2)}px ${(curY * d).toFixed(2)}px`;
      });
    }

    function step() {
      rafId = 0;
      let keepGoing = false;

      if (!isReducedMotion()) {
        const dx = targetX - curX;
        const dy = targetY - curY;
        if (Math.abs(dx) + Math.abs(dy) > 0.0005) {
          curX += dx * DRIFT_LERP;
          curY += dy * DRIFT_LERP;
          keepGoing = true;
        } else {
          curX = targetX;
          curY = targetY;
        }
        applyDriftNow();
      }

      document.querySelectorAll(".js-owl-eyes").forEach((svg) => {
        const pupils = svg.querySelectorAll(".js-pupil");
        if (!pupils.length) return;
        const rect = svg.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        let tx = 0;
        let ty = 0;
        if (mouseX !== null && mouseY !== null) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const angle = Math.atan2(mouseY - cy, mouseX - cx);
          const dist = Math.min(5.5, Math.hypot(mouseX - cx, mouseY - cy) / 48);
          tx = Math.cos(angle) * dist;
          ty = Math.sin(angle) * dist;
        }

        let cur = eyeState.get(svg);
        if (!cur) {
          cur = { x: 0, y: 0 };
          eyeState.set(svg, cur);
        }

        const ex = tx - cur.x;
        const ey = ty - cur.y;
        if (isReducedMotion() || Math.abs(ex) + Math.abs(ey) <= 0.015) {
          cur.x = tx;
          cur.y = ty;
        } else {
          cur.x += ex * EYE_LERP;
          cur.y += ey * EYE_LERP;
          keepGoing = true;
        }

        const tf = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
        pupils.forEach((p) => {
          p.style.transform = tf;
        });
      });

      if (keepGoing) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function schedule() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    syncParallaxFn = applyDriftNow;
    getDriftOffset = function (scale) {
      if (isReducedMotion() || !scale) return { x: 0, y: 0 };
      return { x: curX * scale, y: curY * scale };
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        mouseX = e.clientX;
        mouseY = e.clientY;
        targetX = Math.max(-1, Math.min(1, (e.clientX / vw) * 2 - 1));
        targetY = Math.max(-1, Math.min(1, (e.clientY / vh) * 2 - 1));
        schedule();
      },
      { passive: true }
    );

    function resetToCenter() {
      targetX = 0;
      targetY = 0;
      mouseX = null;
      mouseY = null;
      schedule();
    }

    document.addEventListener("pointerleave", resetToCenter);
    window.addEventListener("blur", resetToCenter);
  }

  function initHoloCards() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target && e.target.closest ? e.target.closest(".js-holo") : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 14;
      card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--holo-op", "0.55");
    });

    document.addEventListener(
      "pointerout",
      (e) => {
        const card = e.target && e.target.closest ? e.target.closest(".js-holo") : null;
        if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--holo-op", "0.16");
      },
      true
    );
  }

  function startClock() {
    function tick() {
      const snap = OS.getClockSnapshot();
      document.querySelectorAll(".js-clock").forEach((el) => {
        el.textContent = snap.time;
      });
      document.querySelectorAll(".js-tz").forEach((el) => {
        el.textContent = snap.tz;
      });
    }
    tick();
    window.setInterval(tick, 1000);
  }

  OS.Interactions = {
    folderPositions,
    initFolderPositions,
    clampFolderPosition,
    bindDesktopFolders,
    initCustomCursor,
    refreshCustomCursor: () => refreshCursorVisibility(),
    initClickBurst,
    initDesktopParallax,
    syncDesktopParallax: () => syncParallaxFn(),
    initHoloCards,
    startClock,
  };
})();
