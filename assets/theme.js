// Light/dark theme. Loaded in <head> without defer so the saved theme applies before the first paint.
// With no saved choice, the page follows the system setting (see the prefers-color-scheme rules in styles.css).
(function () {
  var KEY = "portfolio-theme";
  var root = document.documentElement;
  var systemLight = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function readSaved() {
    try {
      return localStorage.getItem(KEY);
    } catch (error) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {
      // Private mode or blocked storage: the choice simply lasts until the page closes.
    }
  }

  function currentTheme() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") return root.dataset.theme;
    return systemLight && systemLight.matches ? "light" : "dark";
  }

  function syncButtons() {
    var theme = currentTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.dataset.current = theme;
      button.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
      button.title = theme === "dark" ? "Tema claro" : "Tema escuro";
    });
  }

  var saved = readSaved();
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-theme-toggle]");
    if (!button) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    save(next);
    syncButtons();
  });

  document.addEventListener("DOMContentLoaded", syncButtons);
  if (systemLight && systemLight.addEventListener) systemLight.addEventListener("change", syncButtons);
})();
