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


// Footer: el ES / EN va dentro de "contáctame" (así aparece y desaparece con él),
// pero ese texto es más ancho que la barra. Lo alineamos con el borde izquierdo
// de la barra (mismo margen que el logo). Solo lee posiciones: no toca la animación.
(() => {
  const fl = document.querySelector(".footer-cta .footer-lang");
  const bar = document.querySelector(".fixed-bar");
  if (!fl || !bar) return;
  const cta = fl.parentElement;

  function place() {
    const b = bar.getBoundingClientRect();
    const c = cta.getBoundingClientRect();
    fl.style.left = (b.left - c.left + 16) + "px";
  }

  new MutationObserver(place).observe(bar, { attributes: true, attributeFilter: ["style"] });
  window.addEventListener("resize", place);
  window.addEventListener("load", place);
  place();
})();
