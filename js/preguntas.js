const buscar = document.getElementById("buscar");
const preguntas = [...document.querySelectorAll(".folds details")];
const inicio = preguntas.map(p => p.open);
const normalizar = texto => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function filtrar() {
  const consulta = normalizar(buscar.value.trim());
  let cuenta = 0;
  preguntas.forEach((pregunta, i) => {
    const coincide = consulta.split(/\s+/).every(palabra => normalizar(pregunta.textContent).includes(palabra));
    pregunta.hidden = !coincide;
    pregunta.open = consulta ? coincide : inicio[i];
    if (coincide) cuenta++;
  });
  document.getElementById("contador").textContent = !consulta ? "" :
    cuenta === 0 ? "Sin resultados. Prueba otra palabra o borra la búsqueda." :
    cuenta === 1 ? "Una pregunta encontrada" : cuenta + " preguntas encontradas";
}

document.getElementById("buscador").hidden = false;
buscar.addEventListener("input", filtrar);
filtrar();
