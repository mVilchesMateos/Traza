// Componente compartido por la portada y la mesa de análisis.
// Cada expediente solo muestra los sucesos de las fuentes seleccionadas.
function porId(id) {
  return document.getElementById(id);
}

function escribir(id, texto) {
  porId(id).textContent = texto;
}

function etiqueta(tipo, texto) {
  const nodo = document.createElement(tipo);
  nodo.textContent = texto;
  return nodo;
}

const expediente = (() => {
  const demo = Boolean(porId("borrador"));
  const parametros = new URLSearchParams(location.search);
  const solicitada = parametros.get("caso");
  const opciones = document.querySelectorAll("[data-caso]");
  const boton = porId("segunda");
  let clave = demo && Object.hasOwn(casos, solicitada) ? solicitada : "usb";
  let caso = casos[clave];
  let completa = demo && parametros.get("registro") === clave;

  // El extracto y la cronología de la portada comparten las mismas pruebas.
  function actualizarExtracto() {
    function anotar(id, [hora, , hecho], fuente) {
      porId(id).replaceChildren(etiqueta("strong", hora), " " + hecho, etiqueta("small", fuente));
    }
    escribir("extracto-id", caso.id + " · " + (completa ? "Dos fuentes" : "Una fuente"));
    escribir("extracto-titulo", completa ? caso.resultado : caso.pregunta);
    anotar("extracto-uno", caso.eventos[1], caso.fuente);
    porId("extracto-dos").hidden = !completa;
    if (completa) anotar("extracto-dos", caso.segunda, caso.extra);
    escribir("extracto-clave", completa ? "Qué queda por aclarar" : "Lo que sabemos hasta ahora");
    escribir("extracto-limite", completa ? caso.limite : caso.duda);
    escribir("contrastar", (completa ? "Quitar" : "Añadir") + " «" + caso.extra + "»");
    porId("contrastar").hidden = false;
  }

  function mostrar() {
    const fuentes = completa ? 2 : 1;
    const eventos = cronologia(caso, completa);
    const filas = eventos.map(evento => {
      const [hora, , hecho] = evento;
      const fila = document.createElement("li");
      const detalle = etiqueta("span", hecho);
      const adicional = evento === caso.segunda;
      if (adicional) fila.className = "nuevo";
      detalle.append(etiqueta("small", adicional ? caso.extra : caso.fuente));
      fila.append(etiqueta("time", hora), detalle);
      return fila;
    });
    porId("sucesos").replaceChildren(...filas);
    escribir("titular", completa ? caso.resultado : "Falta una prueba");
    escribir("hallazgo", completa ? caso.conclusion + " " + caso.limite : caso.duda);
    porId("titular").parentElement.dataset.tipo = completa ? caso.tipo : "pendiente";
    boton.textContent = (completa ? "Quitar" : "Añadir") + " «" + caso.extra + "»";
    boton.classList.toggle("incluida", completa);
    boton.hidden = false;
    escribir("pista", completa ? caso.despues : caso.antes);
    if (demo) {
      escribir("tarea", caso.tarea);
      escribir("entrada", caso.segunda[0] + " | " + caso.segunda[1]);
      porId("registro-extra").hidden = !completa;
      if (!completa) porId("registro-extra").open = false;
      escribir("referencia", caso.id + " · " + caso.fecha);
      escribir("asunto", caso.pregunta);
      const nombre = caso.fuente + " · " + caso.archivo + " · Copia " + caso.correcta +
        " verificada. Original en " + caso.deposito + ".";
      escribir("origen", nombre + (completa ? " " + caso.remitente + " aporta «" + caso.extra + "»." : ""));
      escribir("pendiente", completa ? caso.proximo : "Consultar el registro «" + caso.extra + "».");
    } else {
      escribir("fuentes", fuentes + (completa ? " fuentes" : " fuente") + " · Hora UTC");
      escribir("soporte", caso.equipo);
      porId("probar").href = "public/demo.html?caso=" + clave + (completa ? "&registro=" + clave : "");
      actualizarExtracto();
    }
  }

  function elegir() {
    opciones.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.caso === clave)));
    escribir("id-caso", "Caso de ejemplo · " + caso.id);
    escribir("pregunta", caso.pregunta);
    escribir("encargo", caso.encargo);
    mostrar();
  }

  opciones.forEach(b => b.addEventListener("click", () => {
    if (b.dataset.caso === clave) return;
    clave = b.dataset.caso;
    caso = casos[clave];
    completa = false;
    elegir();
    document.dispatchEvent(new Event("cambiocaso"));
  }));
  if (!demo) {
    porId("contrastar").addEventListener("click", () => boton.click());
    document.querySelector(".evidence-art a").addEventListener("click", () => {
      if (clave !== "usb") opciones[0].click();
    });
  }
  boton.addEventListener("click", () => {
    completa = !completa;
    mostrar();
  });
  elegir();
  document.querySelector(".casos").hidden = false;
  return {
    actual: () => caso,
    conRegistro: () => completa,
    reiniciar() { completa = false; mostrar(); }
  };
})();
