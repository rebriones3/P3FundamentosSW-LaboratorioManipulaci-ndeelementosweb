// ===============================
// Elementos del DOM
// ===============================
const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnVerJson = document.getElementById("btnVerJson");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");
const btnFiltrar = document.getElementById("btnFiltrar");

btnAgregar.addEventListener("click", agregarEstudiante);
btnLimpiar.addEventListener("click", limpiarTabla);
btnVerJson.addEventListener("click", mostrarJsonGeneral);
btnBuscar.addEventListener("click", buscarEstudiantes);
btnLimpiarBusqueda.addEventListener("click", limpiarBusqueda);
btnFiltrar.addEventListener("click", filtrarPorCarrera);

// Modal de Bootstrap (se crea una sola instancia y se reutiliza)
const modalJson = new bootstrap.Modal(document.getElementById("modalJson"));

// ===============================
// Estado global de la aplicación
// ===============================

// Arreglo principal donde se guardan todos los estudiantes registrados
let estudiantes = [];

// Contador de estudiantes (se usa para el id de cada uno y para el total)
let contadorEstudiantes = 0;

// Variable para saber si estamos editando un estudiante o agregando uno nuevo
// Si es null, significa que no hay ninguna edición activa
let idEnEdicion = null;

// ===============================
// Registrar / Guardar edición
// ===============================
function agregarEstudiante() {
  const estudiante = obtenerDatosFormulario();

  if (!validarEstudiante(estudiante)) {
    mostrarMensaje("Debe completar todos los campos.", "warning");
    return;
  }

  if (idEnEdicion === null) {
    // Modo agregar: se crea un id nuevo y se guarda en el arreglo
    contadorEstudiantes++;
    estudiante.id = contadorEstudiantes;
    estudiantes.push(estudiante);

    mostrarMensaje("Estudiante agregado correctamente.", "success");
    notificarToast("Estudiante agregado correctamente");
  } else {
    // Modo edición: se busca el estudiante por id y se actualizan sus datos
    const estudianteAEditar = estudiantes.find(function (est) {
      return est.id === idEnEdicion;
    });

    estudianteAEditar.nombre = estudiante.nombre;
    estudianteAEditar.carrera = estudiante.carrera;
    estudianteAEditar.semestre = estudiante.semestre;

    mostrarMensaje("Estudiante actualizado correctamente.", "success");
    notificarToast("Estudiante actualizado correctamente");

    terminarEdicion();
  }

  cargarTabla(estudiantes);
  refrescarContador();
  limpiarFormulario();
}

function obtenerDatosFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const carrera = document.getElementById("carrera").value;
  const semestre = document.getElementById("semestre").value;

  const estudiante = {
    nombre: nombre,
    carrera: carrera,
    semestre: semestre
  };

  return estudiante;
}

function validarEstudiante(estudiante) {
  if (estudiante.nombre === "" || estudiante.carrera === "" || estudiante.semestre === "") {
    return false;
  }

  return true;
}

// ===============================
// Tabla: se dibuja siempre a partir de un arreglo
// (se usa tanto para mostrar todo, como resultados de búsqueda/filtro)
// ===============================
function cargarTabla(listaEstudiantes) {
  const cuerpoTabla = document.getElementById("cuerpoTabla");
  cuerpoTabla.innerHTML = "";

  listaEstudiantes.forEach(function (estudiante, index) {
    const fila = document.createElement("tr");

    const columnaNumero = document.createElement("td");
    columnaNumero.textContent = index + 1;

    const columnaNombre = document.createElement("td");
    columnaNombre.textContent = estudiante.nombre;

    const columnaCarrera = document.createElement("td");
    columnaCarrera.textContent = estudiante.carrera;

    const columnaSemestre = document.createElement("td");
    columnaSemestre.textContent = estudiante.semestre;

    const columnaAcciones = document.createElement("td");
    columnaAcciones.appendChild(crearBotonesAccion(estudiante));

    fila.appendChild(columnaNumero);
    fila.appendChild(columnaNombre);
    fila.appendChild(columnaCarrera);
    fila.appendChild(columnaSemestre);
    fila.appendChild(columnaAcciones);

    cuerpoTabla.appendChild(fila);
  });
}

// Crea los 3 botones de la columna Acciones: JSON, Editar, Eliminar
function crearBotonesAccion(estudiante) {
  const contenedor = document.createElement("div");
  contenedor.className = "d-flex gap-1";

  const btnJson = document.createElement("button");
  btnJson.textContent = "JSON";
  btnJson.className = "btn btn-sm btn-info text-white";
  btnJson.addEventListener("click", function () {
    verJsonIndividual(estudiante.id);
  });

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "Editar";
  btnEditar.className = "btn btn-sm btn-warning";
  btnEditar.addEventListener("click", function () {
    editarEstudiante(estudiante.id);
  });

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.className = "btn btn-sm btn-danger";
  btnEliminar.addEventListener("click", function () {
    eliminarEstudiante(estudiante.id);
  });

  contenedor.appendChild(btnJson);
  contenedor.appendChild(btnEditar);
  contenedor.appendChild(btnEliminar);

  return contenedor;
}

// ===============================
// Modal JSON (individual y general)
// ===============================
function abrirModalJson(titulo, datos) {
  document.getElementById("modalJsonTitulo").textContent = titulo;
  document.getElementById("contenidoJson").textContent = JSON.stringify(datos, null, 2);
  modalJson.show();
}

function verJsonIndividual(id) {
  const estudiante = estudiantes.find(function (est) {
    return est.id === id;
  });

  abrirModalJson("Datos del estudiante: " + estudiante.nombre, estudiante);
}

function mostrarJsonGeneral() {
  if (estudiantes.length === 0) {
    abrirModalJson("Estudiantes registrados", "Todavía no hay estudiantes registrados.");
    return;
  }

  abrirModalJson("Estudiantes registrados (" + estudiantes.length + ")", estudiantes);
}

// ===============================
// Editar estudiante
// ===============================
function editarEstudiante(id) {
  const estudiante = estudiantes.find(function (est) {
    return est.id === id;
  });

  // Se cargan los datos del estudiante en el formulario
  document.getElementById("nombre").value = estudiante.nombre;
  document.getElementById("carrera").value = estudiante.carrera;
  document.getElementById("semestre").value = estudiante.semestre;

  // Se activa el modo edición
  idEnEdicion = id;
  btnAgregar.textContent = "Guardar cambios";

  mostrarMensaje("Editando estudiante: " + estudiante.nombre, "warning");
}

function terminarEdicion() {
  idEnEdicion = null;
  btnAgregar.textContent = "Agregar estudiante";
}

// ===============================
// Eliminar estudiante (con confirmación con SweetAlert2)
// ===============================
function eliminarEstudiante(id) {
  const estudiante = estudiantes.find(function (est) {
    return est.id === id;
  });

  Swal.fire({
    title: "¿Eliminar estudiante?",
    text: "Se eliminará a " + estudiante.nombre + ". Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#dc3545"
  }).then(function (resultado) {
    if (resultado.isConfirmed) {
      // Se quita del arreglo el estudiante con ese id
      estudiantes = estudiantes.filter(function (est) {
        return est.id !== id;
      });

      // Si se estaba editando justo ese estudiante, se sale del modo edición
      if (idEnEdicion === id) {
        terminarEdicion();
        limpiarFormulario();
      }

      cargarTabla(estudiantes);
      refrescarContador();

      mostrarMensaje("Estudiante eliminado correctamente.", "danger");
      Swal.fire("Eliminado", "El estudiante fue eliminado correctamente.", "success");
    }
  });
}

// ===============================
// Buscador (por nombre, carrera o semestre)
// ===============================
function buscarEstudiantes() {
  const texto = document.getElementById("inputBuscar").value.trim().toLowerCase();

  if (texto === "") {
    mostrarMensaje("Escriba un texto para buscar.", "warning");
    return;
  }

  const resultados = estudiantes.filter(function (est) {
    return est.nombre.toLowerCase().includes(texto) ||
      est.carrera.toLowerCase().includes(texto) ||
      est.semestre.toString().includes(texto);
  });

  cargarTabla(resultados);
  mostrarMensaje("Se encontraron " + resultados.length + " estudiante(s).", "info");
}

function limpiarBusqueda() {
  document.getElementById("inputBuscar").value = "";
  cargarTabla(estudiantes);
  mostrarMensaje("Mostrando todos los estudiantes.", "secondary");
}

// ===============================
// Filtro por carrera
// ===============================
function filtrarPorCarrera() {
  const carreraSeleccionada = document.getElementById("selectFiltroCarrera").value;

  if (carreraSeleccionada === "Todas") {
    cargarTabla(estudiantes);
    mostrarMensaje("Mostrando todos los estudiantes.", "secondary");
    return;
  }

  const resultados = estudiantes.filter(function (est) {
    return est.carrera === carreraSeleccionada;
  });

  cargarTabla(resultados);
  mostrarMensaje("Estudiantes de " + carreraSeleccionada + ": " + resultados.length, "info");
}

// ===============================
// Total, limpiar formulario/tabla y mensajes
// ===============================
function refrescarContador() {
  document.getElementById("totalEstudiantes").textContent = estudiantes.length;
}

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("carrera").value = "";
  document.getElementById("semestre").value = "";
}

function limpiarTabla() {
  document.getElementById("cuerpoTabla").innerHTML = "";
  estudiantes = [];
  contadorEstudiantes = 0;
  terminarEdicion();
  limpiarFormulario();
  refrescarContador();

  mostrarMensaje("Tabla limpiada correctamente.", "secondary");
  notificarToast("Se limpió la tabla de estudiantes");
}

function mostrarMensaje(texto, tipo) {
  const mensaje = document.getElementById("mensaje");
  mensaje.className = `alert alert-${tipo} mt-3`;
  mensaje.classList.remove("d-none");
  mensaje.textContent = texto;
}

// Notificación breve con Toastify (se usa junto con el mensaje de la alerta)
function notificarToast(texto) {
  Toastify({
    text: texto,
    duration: 3000,
    gravity: "top",
    position: "right",
    close: true,
    style: {
      background: "#198754"
    }
  }).showToast();
}