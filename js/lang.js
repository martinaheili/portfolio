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

