// Light/dark theme. Loaded in <head> without defer so the saved theme applies before the first paint.
// Dark is the default for every visitor; light applies only after the visitor picks it.
(function () {
  var KEY = "portfolio-theme";
  var root = document.documentElement;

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
    return root.dataset.theme === "light" ? "light" : "dark";
  }

  function syncButtons() {
    var theme = currentTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.dataset.current = theme;
      button.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
      button.title = theme === "dark" ? "Tema claro" : "Tema escuro";
    });
  }

  root.dataset.theme = readSaved() === "light" ? "light" : "dark";

  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-theme-toggle]");
    if (!button) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    save(next);
    syncButtons();
  });

  document.addEventListener("DOMContentLoaded", syncButtons);
})();
