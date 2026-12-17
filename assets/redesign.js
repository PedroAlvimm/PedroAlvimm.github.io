// Relógio de Brasília no pé do hero.
(function () {
  var el = document.querySelector("[data-clock]");
  if (!el) return;
  var fmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
  function tick() { el.textContent = fmt.format(new Date()); }
  tick();
  setInterval(tick, 30000);
})();
