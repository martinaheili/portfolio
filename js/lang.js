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


// Footer: el ES / EN va dentro de "contáctame" (así aparece y desaparece con él).
// Se coloca a la derecha (alineado con el botón del tema) y justo encima de las letras:
// la caja del texto es mucho más alta que las letras, así que se calcula dónde
// empiezan de verdad. Solo lee posiciones: no toca la animación de la barra.
(() => {
  const fl = document.querySelector(".footer-cta .footer-lang");
  const bar = document.querySelector(".fixed-bar");
  if (!fl || !bar) return;
  const cta = fl.parentElement;
  const word = cta.querySelector(":scope > a");
  const toggle = bar.querySelector(".theme-toggle");
  const ctx = document.createElement("canvas").getContext("2d");
  const GAP = 6;

  function place() {
    const b = bar.getBoundingClientRect();
    const c = cta.getBoundingClientRect();
    const right = toggle ? toggle.getBoundingClientRect().right : b.right - 16;
    fl.style.left = "auto";
    fl.style.right = (c.right - right) + "px";

    // arriba de las letras: caja del texto + (alto de la fuente - alto real de las letras)
    const cs = getComputedStyle(word);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    // altura de la "t" (sin contar la tilde de la "á", que sube más)
    const m = ctx.measureText(word.textContent.normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    const range = document.createRange();
    range.selectNodeContents(word);
    const box = range.getClientRects()[0];
    if (!box) return;
    const glyphTop = box.top + (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent);
    fl.style.bottom = "auto";
    fl.style.top = (glyphTop - c.top - fl.offsetHeight - GAP) + "px";
  }

  new MutationObserver(place).observe(bar, { attributes: true, attributeFilter: ["style"] });
  window.addEventListener("resize", place);
  window.addEventListener("load", place);
  if (document.fonts) document.fonts.ready.then(place);
  place();
})();
