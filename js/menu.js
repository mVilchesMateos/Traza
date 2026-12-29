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
