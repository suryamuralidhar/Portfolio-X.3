(() => {
  const cfg = window.SURYA_CONFIG || {};
  const themes = cfg.themes || {};
  const key = cfg.activeTheme || "forest";
  const theme = themes[key] || themes.forest;
  if (!theme) return;
  const root = document.documentElement;
  Object.entries(theme).forEach(([name, value]) => { if (name !== "name") root.style.setProperty("--" + name, value); });
  root.dataset.theme = key;
  window.dispatchEvent(new CustomEvent("surya-theme-change", { detail: theme }));
  window.SuryaPortfolioThemes = { themes, activeTheme: key };
})();
