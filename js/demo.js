// La comprobación de una copia es independiente de las conclusiones del informe.
const botonesCopia = document.querySelectorAll("[data-copy]");
const verificar = porId("verificar");
const estado = porId("estado");
const nota = porId("nota");
let copia = "A";
let version = 0;
let verificada = false;

function custodia(caso) {
  const acciones = [
    caso.origen + " entrega " + caso.archivo + " al laboratorio.",
    "El laboratorio registra la referencia del original.",
    "El analista revisa las copias disponibles.",
    caso.remitente + " entrega «" + caso.extra + "»."
  ];
  escribir("deposito", caso.fecha + " · UTC · Original en el depósito " + caso.deposito);
  porId("custodia").replaceChildren(...acciones.map((accion, i) => {
    const fila = document.createElement("li");
    fila.append(etiqueta("time", caso.horas[i]), etiqueta("span", accion));
    return fila;
  }));
}

function reflejarNota() {
  const valor = nota.value.trim();
  porId("texto-nota").hidden = !valor;
  porId("texto-nota").querySelector("p").textContent = valor;
}

function seleccionar(letra) {
  const caso = expediente.actual();
  copia = letra;
  version++;
  verificada = false;
  botonesCopia.forEach(b => {
    const k = b.dataset.copy;
    const hora = caso.diferencia[k === caso.correcta ? 0 : 1];
    b.querySelector("span").textContent = hora;
    b.setAttribute("aria-pressed", String(k === copia));
  });
  escribir("archivo", caso.archivo + " · " + caso.equipo + " · UTC");
  const filas = muestra(caso, copia).split("\n").map(linea => {
    const distinta = linea.startsWith(caso.diferencia[0]) || linea.startsWith(caso.diferencia[1]);
    return etiqueta(distinta ? "mark" : "span", linea);
  });
  porId("lineas").replaceChildren(...filas);
  escribir("ref", huellas[caso.id][caso.correcta]);
  escribir("hash-label", "Copia " + copia);
  escribir("hash", "Pendiente de verificación");
  escribir("motor", "SHA-256");
  escribir("estado", "");
  escribir("verificar", "Comprobar copia " + copia);
  verificar.disabled = false;
  document.querySelector(".next-step").hidden = true;
  porId("borrador").hidden = true;
  porId("ayuda").hidden = false;
  nota.value = "";
  reflejarNota();
}

async function calcularHuella(texto) {
  const bytes = new TextEncoder().encode(texto);
  const buffer = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function comparar() {
  const caso = expediente.actual();
  const inicio = version;
  const elegida = copia;
  verificar.disabled = true;
  let valor;
  let metodo;
  try {
    valor = await calcularHuella(muestra(caso, elegida));
    metodo = "Web Crypto · SHA-256";
  } catch {
    // Muestras estáticas para los navegadores sin Web Crypto.
    valor = huellas[caso.id][elegida];
    metodo = "SHA-256 precalculado para la muestra";
  }
  if (version !== inicio) return;
  escribir("motor", metodo);
  escribir("hash", valor);
  verificada = valor === huellas[caso.id][caso.correcta];
  estado.classList.toggle("aviso", !verificada);
  const [original, cambio] = caso.diferencia;
  const aviso = verificada
    ? "La copia " + copia + " coincide con el original. Ya puedes revisar el informe."
    : "La copia " + copia + " indica las " + cambio + " en lugar de las " + original +
      ". Se ha descartado. Selecciona la copia " + caso.correcta + " y compruébala.";
  estado.textContent = aviso + (metodo.includes("precalculado") ? " Se usaron huellas precalculadas." : "");
  escribir("verificar", verificada ? "Copia verificada" : "Copia descartada");
  document.querySelector(".next-step").hidden = !verificada;
  porId("borrador").hidden = !verificada;
  porId("ayuda").hidden = verificada;
}

function descargar() {
  if (!verificada) return;
  const caso = expediente.actual();
  const completo = expediente.conRegistro();
  const eventos = cronologia(caso, completo).map(evento => {
    const fuente = evento === caso.segunda ? caso.extra : caso.fuente;
    return evento[0] + " | " + evento[2] + " [" + fuente + "]";
  });
  const recorrido = [...porId("custodia").children].map(li =>
    li.firstChild.textContent + " | " + li.lastChild.textContent);
  const contenido = [
    "TRAZA · INFORME " + caso.id + " · " + caso.fecha + " · UTC",
    caso.pregunta, "Datos ficticios. Sin valor pericial.",
    "", "CONCLUSIÓN", porId("hallazgo").textContent,
    "", "CRONOLOGÍA", ...eventos,
    "", "PRUEBAS CONSULTADAS", porId("origen").textContent,
    caso.equipo, porId("motor").textContent,
    "Referencia SHA-256: " + porId("ref").textContent,
    "Copia " + copia + ": " + porId("hash").textContent,
    muestra(caso, copia),
    ...(completo ? [porId("entrada").textContent] : []),
    "", "CUSTODIA Y RECEPCIÓN DE FUENTES", ...recorrido,
    "", "PENDIENTE DE REVISIÓN", porId("pendiente").textContent,
    ...(nota.value.trim() ? ["", "NOTA DEL ANALISTA", nota.value.trim()] : [])
  ].join("\n");
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(new Blob([contenido], {type:"text/plain;charset=utf-8"}));
  enlace.download = "Traza_" + caso.id + (completo ? "_dos-fuentes" : "_una-fuente") + ".txt";
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
}

function iniciarCaso() {
  document.querySelectorAll(".proof").forEach(d => d.open = false);
  custodia(expediente.actual());
  seleccionar("A");
}

botonesCopia.forEach(b => b.addEventListener("click", () => {
  if (b.dataset.copy !== copia) seleccionar(b.dataset.copy);
}));
verificar.addEventListener("click", comparar);
nota.addEventListener("input", reflejarNota);
porId("informe").addEventListener("click", descargar);
porId("imprimir").addEventListener("click", () => window.print());
document.addEventListener("cambiocaso", iniciarCaso);
porId("reiniciar").addEventListener("click", () => {
  expediente.reiniciar();
  iniciarCaso();
  botonesCopia[0].focus();
});
iniciarCaso();
