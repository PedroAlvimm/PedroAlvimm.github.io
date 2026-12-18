// Abertura: mostra um currículo em branco e embaçado; um corte de katana risca a tela,
// as duas metades se separam e revelam o portfólio de verdade.
// O script no <head> só marca <html class="ki-play"> na primeira visita da aba
// (ou com ?intro na URL) e nunca com "reduzir movimento" ativado.
(function () {
  var root = document.documentElement;
  var ki = document.querySelector(".ki");
  if (!ki) return;
  if (!root.classList.contains("ki-play")) {
    ki.remove();
    return;
  }

  try {
    sessionStorage.setItem("ki-visto", "1");
  } catch (error) {
    // sem sessionStorage a abertura volta a aparecer a cada carregamento
  }

  // a metade de baixo recebe uma cópia do site falso; o recorte só entra na hora do corte
  var a = ki.querySelector(".ki-a");
  var b = ki.querySelector(".ki-b");
  b.appendChild(a.firstElementChild.cloneNode(true));

  // ângulo e comprimento da lâmina: do ponto (0, 70%) ao ponto (100%, 30%) da tela
  function measure() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var rise = 0.4 * h;
    ki.style.setProperty("--ki-ang", (-Math.atan2(rise, w) * 180) / Math.PI + "deg");
    ki.style.setProperty("--ki-len", Math.hypot(w, rise) + "px");
  }
  measure();
  window.addEventListener("resize", measure);

  var timers = [];
  var finished = false;

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function finish() {
    if (finished) return;
    finished = true;
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", measure);
    root.classList.remove("ki-play");
    ki.remove();
  }

  function split() {
    ki.classList.add("is-split");
    later(finish, 1450);
  }

  function slash() {
    ki.classList.add("is-cut", "is-slash");
    later(split, 560);
  }

  function skip() {
    if (ki.classList.contains("is-slash")) return;
    timers.forEach(clearTimeout);
    timers = [];
    slash();
  }

  function onKey(event) {
    if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      skip();
    }
  }

  ki.addEventListener("click", function (event) {
    // o link da versão profissional navega direto, sem disparar o corte
    if (event.target.closest(".ki-pro")) return;
    skip();
  });
  document.addEventListener("keydown", onKey);
  later(slash, 1700);
})();
