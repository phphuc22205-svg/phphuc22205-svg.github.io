/* ==========================================================================
   STATE MANAGEMENT, I18N & SAFE UTILITIES
   ========================================================================== */

(function () {
  const cfg = window.PORTFOLIO_CONFIG;

  function safeRead(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
  }

  const shouldPersist = cfg.settings.persistPreferences === true;
  const initialLang = shouldPersist
    ? safeRead("pos_lang", cfg.settings.defaultLang)
    : cfg.settings.defaultLang;
  const initialTheme = shouldPersist
    ? safeRead("pos_theme", cfg.settings.defaultTheme)
    : cfg.settings.defaultTheme;

  const state = {
    lang: initialLang === "vi" ? "vi" : "en",
    theme: initialTheme === "light" ? "light" : "dark",
    swag: cfg.settings.defaultSwag !== false,

    activeMobilePage: cfg.settings.defaultOpenWindow || "about",
    workFilter: "all",
    activeProjectId: null,
    activeVideoIdx: 0,
    expandedIndexIds: new Set(),
    openFaqIds: new Set([0]),
    selectedContactScope:
      cfg.contact.scopes && cfg.contact.scopes[0] ? cfg.contact.scopes[0].id : "",
    spotlightOpen: false,
    mobileSheetOpen: false,
  };

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[state.lang] ?? val.en ?? val.vi ?? "";
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applySystemClasses() {
    const root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("lang", state.lang);
    root.classList.toggle("off-swag", !state.swag);

    const finePointer = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    root.classList.toggle("has-custom-cursor", state.swag && finePointer);

    document.title = t(cfg.meta.siteTitle);
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("global-toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2200);
  }

  function setLang(next) {
    state.lang = next === "vi" ? "vi" : "en";
    if (shouldPersist) safeWrite("pos_lang", state.lang);
    applySystemClasses();
  }

  function setTheme(next) {
    state.theme = next === "light" ? "light" : "dark";
    if (shouldPersist) safeWrite("pos_theme", state.theme);
    applySystemClasses();
  }

  function setSwag(next) {
    state.swag = Boolean(next);
    applySystemClasses();
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore
    }
    document.body.removeChild(ta);
  }

  window.PortfolioOS = {
    cfg,
    state,
    t,
    esc,
    applySystemClasses,
    showToast,
    setLang,
    setTheme,
    setSwag,
    copyToClipboard,
  };
})();
