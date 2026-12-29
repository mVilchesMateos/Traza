// Las muestras son texto UTF-8. Solo cambia el minuto de la segunda línea.
const copias = {
  A: "08:40 | USB conectado | USB-16\n08:43 | Carpeta abierta | Clientes\n08:51 | USB retirado | USB-16",
  B: "08:40 | USB conectado | USB-16\n08:48 | Carpeta abierta | Clientes\n08:51 | USB retirado | USB-16"
};
// Huellas conocidas para poder enseñar la comparación incluso sin Web Crypto.
const huellas = {
  A: "903987fee637f86209719a3ff5577899c5e3dceac00775afd161a124ad3bf409",
  B: "ca4a104e6795ce99635afe892f9a97d269c233905fea286358e3d174d3b9ef1e"
};
const referencia = huellas.A;
const botones = document.querySelectorAll("[data-copy]");
const opciones = document.querySelector("#opciones");
const estado = document.querySelector("#estado");
const respuesta = document.querySelector("#respuesta");
const verificar = document.querySelector("#verificar");
const informe = document.querySelector("#informe");
const resultado = document.querySelector("#hash");
let actual = "A";
let version = 0;

document.querySelector("#ref").textContent = referencia;

function seleccionar(copia) {
  actual = copia;
  version++;
  document.querySelector("#motor").textContent = "Traza Demo 1.0 · SHA-256";
  botones.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.copy === actual)));
  document.querySelector("#archivo").textContent = "actividad.log · Copia " + copia + " · UTC";
  document.querySelector("#lineas").textContent = copias[copia];
  resultado.textContent = "Pendiente de verificación";
  estado.textContent = "";
  respuesta.textContent = "";
  opciones.disabled = true;
  informe.disabled = true;
  verificar.disabled = false;
  opciones.querySelectorAll("input").forEach(opcion => opcion.checked = false);
  document.querySelector("#ayuda").textContent = "Verifica primero una copia que coincida con la referencia.";
}

async function calcularHuella(texto) {
  const bytes = new TextEncoder().encode(texto);
  const buffer = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function comparar() {
  // Si el usuario cambia de copia mientras se calcula, se descarta el resultado anterior.
  const inicio = version;
  verificar.disabled = true;
  let valor;
  let metodo;
  try {
    valor = await calcularHuella(copias[actual]);
    metodo = "Web Crypto · SHA-256";
  } catch {
    valor = huellas[actual];
    metodo = "SHA-256 precalculado para la muestra";
  }
  if (version !== inicio) return;
  document.querySelector("#motor").textContent = "Traza Demo 1.0 · " + metodo;
  resultado.textContent = valor;
  const coincide = valor === referencia;
  estado.classList.toggle("aviso", !coincide);
  estado.textContent = coincide
    ? "Las huellas coinciden. Puedes evaluar el hallazgo con esta copia."
    : "Las huellas difieren. La segunda línea indica las 08:48. Descarta esta copia y comprueba la otra.";
  opciones.disabled = !coincide;
  if (coincide) document.querySelector("#ayuda").textContent = "Selecciona la conclusión respaldada por los datos.";
}

const mensajes = {
  hechos: "Correcto. El registro recoge dos acciones, pero falta un evento de escritura o una segunda fuente que confirme la transferencia.",
  copia: "Abrir una carpeta permite consultar su contenido. ¿Qué línea acredita que se escribieron datos en el USB?",
  nada: "Es posible que el sistema no registrase todas las acciones. La ausencia de una entrada no descarta la copia."
};

opciones.addEventListener("change", evento => {
  const eleccion = evento.target.value;
  informe.disabled = eleccion !== "hechos";
  respuesta.classList.toggle("aviso", informe.disabled);
  respuesta.textContent = mensajes[eleccion];
});

informe.addEventListener("click", () => {
  const texto = [
    "TRAZA · CASO DIDÁCTICO EV-024 · 12/11/2026 · UTC",
    "Datos simulados. Sin valor pericial.",
    "Origen: PT-07, actividad.log. Original en depósito L-03.",
    "Custodia: 09:12 Soporte entrega al laboratorio. 09:24 Verificación. 10:05 Revisión por Análisis.",
    document.querySelector("#motor").textContent,
    "Referencia: " + referencia,
    "Copia " + actual + ": " + resultado.textContent,
    "Resultado: coincidencia con la referencia.",
    "", copias[actual], "",
    "Hallazgo: se conectó el USB y se abrió la carpeta Clientes.",
    "Límite: estos eventos no permiten determinar si se transfirieron archivos ni identificar a la persona.",
    "Pendiente: contrastar con registros de escritura autorizados."
  ].join("\n");
  const fichero = new Blob([texto], {type: "text/plain;charset=utf-8"});
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(fichero);
  enlace.download = "Traza_EV-024.txt";
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
});

botones.forEach(b => b.addEventListener("click", () => seleccionar(b.dataset.copy)));
verificar.addEventListener("click", comparar);
document.querySelector("#reiniciar").addEventListener("click", () => {
  seleccionar("A");
  botones[0].focus();
});
seleccionar("A");
