// Seleccionamos los inputs (entradas)
const inputNivel = document.getElementById("input-nivel");
const inputCargas = document.getElementById("input-cargas");

// Seleccionamos los elementos donde mostraremos los resultados
const resTotales = document.getElementById("res-totales");
const resDano = document.getElementById("res-dano");
const resDuracion = document.getElementById("res-duracion");
const resAoe = document.getElementById("res-aoe");

// Función matemática para calcular y actualizar la vista
function calcularCuriosidad() {
  // Obtenemos los valores de los inputs (asegurándonos de que sean números)
  // Si el campo está vacío, usamos 0 por defecto
  const nivel = parseInt(inputNivel.value) || 0;
  const cargasMuertes = parseInt(inputCargas.value) || 0;

  // Matemáticas de la habilidad
  const cargasTotales = nivel + cargasMuertes;
  const danoExtra = cargasTotales * 1;
  const duracionExtra = cargasTotales * 0.3;
  const aoeExtra = cargasTotales * 2;

  // Actualizamos el HTML con los resultados calculados
  resTotales.textContent = cargasTotales;
  resDano.textContent = `+${danoExtra}`;

  // toFixed(1) asegura que solo mostremos 1 decimal (ej: 3.9 en vez de 3.89999)
  resDuracion.textContent = `${duracionExtra.toFixed(1)}%`;
  resAoe.textContent = `+${aoeExtra}`;
}

// Escuchamos los cambios en los inputs para calcular en tiempo real
inputNivel.addEventListener("input", calcularCuriosidad);
inputCargas.addEventListener("input", calcularCuriosidad);

// Ejecutamos la función una vez al cargar la página para mostrar los valores iniciales
calcularCuriosidad();
