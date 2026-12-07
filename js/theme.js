// ==========================
// TEMA CLARO / OSCURO
// --------------------------
// 1. Si la persona ya eligió un tema en la web (click en el botón), se usa ese.
// 2. Si no, se sigue el modo del sistema (claro, oscuro o automático),
//    y si el sistema cambia mientras la web está abierta, la web cambia también.
// El tema inicial se aplica en un script del <head> para que no haya parpadeo;
// aquí se sincroniza el icono y se gestionan los cambios.
// ==========================
const toggleBtn = document.querySelector(".theme-toggle");
const toggleIcon = toggleBtn.querySelector("i");
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggleIcon.classList.toggle("icon-sun", theme === "dark");
  toggleIcon.classList.toggle("icon-moon", theme !== "dark");
}

function systemTheme() {
  return systemDark.matches ? "dark" : "light";
}

// Al cargar: preferencia guardada o, si no hay, la del sistema
setTheme(localStorage.getItem("user-theme") || systemTheme());

// Si cambia el modo del sistema (p. ej. automático al anochecer),
// seguirlo solo mientras la persona no haya elegido uno en la web
systemDark.addEventListener("change", () => {
  if (!localStorage.getItem("user-theme")) setTheme(systemTheme());
});

// Click: cambia el tema y lo guarda como preferencia
toggleBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
  localStorage.setItem("user-theme", next);
});
