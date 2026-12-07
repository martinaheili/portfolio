// ==========================
// IDIOMA (ES / EN)
// Al pulsar ES o EN se guarda la elección; el script del <head> la usa
// en las siguientes visitas. Sin elección guardada, se sigue el idioma del navegador.
// ==========================
document.querySelectorAll("[data-set-lang]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.stopPropagation();
    localStorage.setItem("user-lang", link.dataset.setLang);
  });
});

// En la home, el logo grande del principio ocupa la esquina del botón (sobre todo en móvil).
// Mientras se solapan, el botón se oculta; aparece cuando el logo se encoge al hacer scroll.
// Solo lee posiciones: no interviene en la animación del logo.
(() => {
  const sw = document.querySelector(".lang-switch");
  const logo = document.querySelector("img.logo");
  if (!sw || !logo) return;

  let pending = false;
  function check() {
    pending = false;
    const a = sw.getBoundingClientRect();
    const b = logo.getBoundingClientRect();
    const overlap = b.width > 0 && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    sw.classList.toggle("is-covered", overlap);
  }
  function schedule() {
    if (!pending) { pending = true; requestAnimationFrame(check); }
  }

  document.addEventListener("scroll", schedule, { capture: true, passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  check();
  // el logo termina de encogerse con una animación después del scroll: comprobamos también cada 250 ms
  setInterval(check, 250);
})();
