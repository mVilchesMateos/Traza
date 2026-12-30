// Las cuotas son para todo el equipo. Se comprueban los dos límites a la vez.
const planes = [
  { nombre: "Individual", usuarios: 1, casos: 5, euros: 29 },
  { nombre: "Equipo", usuarios: 5, casos: 25, euros: 89 },
  { nombre: "Laboratorio", usuarios: 15, casos: 100, euros: 219 }
];

function recomendar(personas, casos) {
  return planes.find(p => p.usuarios >= personas && p.casos >= casos);
}

const calculadora = document.getElementById("estimador");
const personas = document.getElementById("usuarios");
const asuntos = document.getElementById("asuntos");
const consultar = document.getElementById("consultar");
const titulo = document.getElementById("recomendacion");
const detalle = document.getElementById("explicacion");
const tarjetas = document.querySelectorAll(".plan");
const moneda = new Intl.NumberFormat("es-ES", {style: "currency", currency: "EUR"});

function actualizarPrecio() {
  const n = personas.valueAsNumber;
  const c = asuntos.valueAsNumber;
  const valida = [n, c].every(v => Number.isSafeInteger(v) && v > 0);
  const plan = valida ? recomendar(n, c) : undefined;
  tarjetas.forEach((tarjeta, i) => tarjeta.classList.toggle("elegido", planes[i] === plan));
  consultar.hidden = !valida;
  if (!valida) {
    titulo.textContent = "Revisa las cantidades";
    detalle.textContent = "Introduce dos números enteros mayores que cero.";
    return;
  }
  if (!plan) {
    titulo.textContent = "Consulta una ampliación";
    detalle.textContent = "Los planes cubren hasta 15 personas y 100 casos abiertos. Podemos estudiar una propuesta para tu equipo.";
    consultar.href = "contacto.html?motivo=informacion";
    consultar.textContent = "Pedir información";
    return;
  }
  titulo.textContent = plan.nombre + " · " + plan.euros + " € al mes";
  const requisito = n <= 1 && c > 5 || n <= 5 && c > 25
    ? "Por el número de casos abiertos. " : "";
  detalle.textContent = requisito + (n === 1 ? "Cuota para una persona." :
    "Equivale a " + moneda.format(plan.euros / n) + " por persona al mes.");
  consultar.textContent = "Consultar " + plan.nombre;
  consultar.href = "contacto.html?plan=" + plan.nombre;
}

calculadora.addEventListener("input", actualizarPrecio);
calculadora.addEventListener("submit", e => e.preventDefault());
calculadora.hidden = false;
actualizarPrecio();
