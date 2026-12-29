// La validación es local. Ningún campo se manda a un servidor.
const formulario = document.querySelector(".form");
const campos = [...formulario.querySelectorAll("input, textarea, select")];
const mensaje = document.querySelector("#mensaje");
const longitud = document.querySelector("#longitud");
const confirmacion = document.querySelector("#resultado");
const motivo = document.querySelector("#motivo");

// Solo se admiten valores de las opciones que ya existen en el formulario.
const parametros = new URLSearchParams(location.search);
const elegido = parametros.get("plan") || parametros.get("motivo");
if ([...motivo.options].some(opcion => opcion.value === elegido)) motivo.value = elegido;

function validar(campo) {
  const texto = campo.value.trim();
  let error = "";
  switch (campo.id) {
    case "nombre":
      if (texto.length < 2) error = "Escribe un nombre de al menos dos caracteres.";
      break;
    case "correo":
      if (!campo.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(texto)) {
        error = "Introduce un correo completo, como alex@example.com.";
      }
      break;
    case "motivo":
      if (!texto) error = "Selecciona un motivo.";
      break;
    case "mensaje":
      if (texto.length < 15) error = "El mensaje debe tener al menos 15 caracteres sin contar los espacios de los extremos.";
      break;
    case "privacidad":
      if (!campo.checked) error = "Confirma que has leído la información de privacidad.";
      break;
  }
  campo.setAttribute("aria-invalid", String(Boolean(error)));
  document.querySelector("#error-" + campo.id).textContent = error;
  return !error;
}

function actualizarContador() {
  longitud.textContent = "Mínimo 15 caracteres · " + mensaje.value.length + "/800";
}

formulario.addEventListener("input", evento => {
  confirmacion.textContent = "";
  if (evento.target === mensaje) actualizarContador();
  if (evento.target.getAttribute("aria-invalid") === "true") validar(evento.target);
});

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  const errores = campos.filter(campo => !validar(campo));
  if (errores.length) {
    confirmacion.textContent = "";
    errores[0].focus();
    return;
  }
  const asunto = motivo.selectedOptions[0].textContent;
  formulario.reset();
  actualizarContador();
  confirmacion.textContent = "Solicitud de prueba validada («" + asunto + "»). No se han enviado ni guardado los datos.";
  confirmacion.focus();
});

formulario.querySelector("button").disabled = false;
