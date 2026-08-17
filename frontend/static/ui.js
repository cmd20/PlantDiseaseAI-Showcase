(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("plant_theme") || (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const savedLang = localStorage.getItem("site_lang") || "ar";

  function applyTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("plant_theme", theme);
    window.dispatchEvent(new CustomEvent("plant:theme", { detail: { theme } }));
  }

  function applyLanguage(lang) {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("site_lang", lang);
    document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
      el.textContent = lang === "ar" ? el.dataset.ar : el.dataset.en;
    });
    document.querySelectorAll("[data-ar-placeholder][data-en-placeholder]").forEach((el) => {
      el.placeholder = lang === "ar" ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
    });
    const titled = document.querySelector("[data-ar-title][data-en-title]");
    if (titled) document.title = lang === "ar" ? titled.dataset.arTitle : titled.dataset.enTitle;
    window.dispatchEvent(new CustomEvent("plant:language", { detail: { lang } }));
  }

  applyTheme(savedTheme);
  applyLanguage(savedLang);
  window.getPlantLang = () => localStorage.getItem("site_lang") || "ar";

  window.showToast = (message, type = "success", timeout = 3600) => {
    const container = document.getElementById("toastContainer");
    if (!container || !message) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<span class="toast-dot"></span><span class="toast-message"></span><button type="button" class="toast-close" aria-label="Close">×</button>`;
    toast.querySelector(".toast-message").textContent = message;
    toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => toast.remove(), timeout);
  };

  document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
  document.getElementById("languageToggle")?.addEventListener("click", () => applyLanguage(window.getPlantLang() === "ar" ? "en" : "ar"));

  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  function closeMenu() { sidebar?.classList.remove("open"); backdrop?.classList.remove("show"); }
  document.getElementById("menuToggle")?.addEventListener("click", () => { sidebar?.classList.toggle("open"); backdrop?.classList.toggle("show"); });
  backdrop?.addEventListener("click", closeMenu);
  document.querySelectorAll(".side-nav a").forEach((a) => a.addEventListener("click", closeMenu));
})();
