// En escritorio el menú siempre está a la vista. En móvil se puede desplegar.
const botonMenu = document.querySelector(".toggle");
const menu = document.querySelector("#menu");
document.documentElement.classList.add("con-js");

function cambiarMenu(abierto) {
  botonMenu.setAttribute("aria-expanded", String(abierto));
  menu.classList.toggle("abierto", abierto);
}

botonMenu.addEventListener("click", () => {
  cambiarMenu(botonMenu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && menu.classList.contains("abierto")) {
    cambiarMenu(false);
    botonMenu.focus();
  }
});

document.addEventListener("click", evento => {
  if (!menu.contains(evento.target) && !botonMenu.contains(evento.target)) cambiarMenu(false);
});

menu.addEventListener("click", e => {
  if (e.target.closest("a")) cambiarMenu(false);
});

const imprimirFicha = document.getElementById("cv");
if (imprimirFicha) {
  imprimirFicha.hidden = false;
  imprimirFicha.addEventListener("click", () => window.print());
}

// Señalar la sección de precios al entrar por su enlace directo.
function paginaActiva() {
  const producto = menu.querySelector('[href="producto.html"][aria-current], [href="producto.html"].en-producto');
  if (!producto) return;
  const precios = menu.querySelector('[href="producto.html#planes"]');
  producto.classList.add("en-producto");
  const esPrecio = location.hash === "#planes";
  (esPrecio ? producto : precios).removeAttribute("aria-current");
  (esPrecio ? precios : producto).setAttribute("aria-current", esPrecio ? "location" : "page");
}
window.addEventListener("hashchange", paginaActiva);
paginaActiva();
