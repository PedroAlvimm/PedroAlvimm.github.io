/* O botão de trocar de versão aparece só no topo da página; ao rolar, ele some
   para não ficar por cima dos cards, e volta quando a pessoa sobe de novo. */
(() => {
  const button = document.querySelector(".version-switch");
  if (!button) return;
  let ticking = false;
  const update = () => {
    button.classList.toggle("is-hidden", window.scrollY > 160);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
})();
