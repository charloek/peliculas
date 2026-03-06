// Referencias DOM
const inputNombre = document.getElementById('inputNombre');
const btnBuscar = document.getElementById('btnBuscar');
const pError = document.getElementById('pError');
const seccionResultado = document.getElementById('seccionResultado');
const tdNombre = document.getElementById('tdNombre');
const tdAnio = document.getElementById('tdAnio');
const imgPoster = document.getElementById('imgPoster');
const tdActores = document.getElementById('tdActores');
const pResena = document.getElementById('pResena');

// Funcion para mostrar error
function mostrarError(mensaje) {
  pError.textContent = mensaje;
  setTimeout(() => {
    pError.textContent = '';
  }, 4000);
}

// Funcion para validar el campo de busqueda
function validar() {
  const valor = inputNombre.value.trim();
  if (valor === '') {
    mostrarError('Por favor escribe el nombre de una película.');
    return false;
  }
  return true;
}

// Funcion para renderizar los datos en el DOM
function mostrarPelicula(datos) {
  tdNombre.textContent = datos.Title;
  tdAnio.textContent = datos.Year;
  imgPoster.src = datos.Poster !== 'N/A' ? datos.Poster : '';
  imgPoster.alt = datos.Title;
  tdActores.textContent = datos.Actors;
  pResena.textContent = datos.Plot;
  seccionResultado.classList.remove('d-none');
}

// Funcion para consumir el API con fetch
async function peticion() {
  if (!validar()) return;

  const titulo = inputNombre.value.trim();
  const url = `https://www.omdbapi.com/?t=${encodeURIComponent(titulo)}&plot=full&apikey=30063268`;

  try {
    const response = await fetch(url);
    const datos = await response.json();

    if (datos.Response === 'False') {
      seccionResultado.classList.add('d-none');
      mostrarError('No se encontró la película. Verifica el nombre e intenta de nuevo.');
      return;
    }

    mostrarPelicula(datos);

  } catch (error) {
    mostrarError('Error al conectar con el servicio. Intenta más tarde.');
  }
}

// Eventos
btnBuscar.addEventListener('click', peticion);

inputNombre.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') peticion();
});
