/* ===============================================
   TaskFlow - Lógica principal
   Mejorado con: búsqueda, edición y documentación JSDoc
   =============================================== */

// --- Referencias a elementos del DOM ---
const form = document.getElementById('form-tarea');
const input = document.getElementById('input-tarea');
const buscador = document.getElementById('buscador');          // NUEVO: campo de búsqueda
const lista = document.getElementById('lista-tareas');
const statTotal = document.getElementById('stat-total');
const statPendientes = document.getElementById('stat-pendientes');
const statCompletadas = document.getElementById('stat-completadas');
const botonesFiltro = document.querySelectorAll('.filtros button');

// --- Estado de la aplicación ---
let tareas = cargarTareas();
let filtroActual = 'todas';
let textoBusqueda = '';   // NUEVO: texto escrito en el buscador

/**
 * Guarda el array de tareas en el localStorage del navegador.
 * @returns {void}
 */
function guardarTareas(){
  localStorage.setItem('taskflow_tareas', JSON.stringify(tareas));
}

/**
 * Carga las tareas guardadas en el localStorage.
 * Si no hay nada guardado, devuelve un array vacío.
 * @returns {Array<Object>} Lista de tareas guardadas.
 */
function cargarTareas(){
  const datos = localStorage.getItem('taskflow_tareas');
  return datos ? JSON.parse(datos) : [];
}

/**
 * Crea una nueva tarea y la añade al array.
 * @param {string} texto - El texto de la tarea.
 * @returns {void}
 */
function crearTarea(texto){
  tareas.push({ id: Date.now(), texto: texto, completada: false });
  guardarTareas();
  render();
}

// --- Añadir tarea al enviar el formulario ---
form.addEventListener('submit', function(e){
  e.preventDefault();
  const texto = input.value.trim();
  if(texto === '') return;   // Validación: no añadir tareas vacías

  // NUEVO: evitar tareas duplicadas
  const yaExiste = tareas.some(t => t.texto.toLowerCase() === texto.toLowerCase());
  if(yaExiste){
    alert('⚠️ Esa tarea ya existe.');
    return;
  }

  crearTarea(texto);
  input.value = '';
});

// --- NUEVO: filtrar mientras se escribe en el buscador ---
buscador.addEventListener('input', function(){
  textoBusqueda = buscador.value.toLowerCase();
  render();
});

// --- Cambiar el filtro activo (todas / pendientes / completadas) ---
botonesFiltro.forEach(function(boton){
  boton.addEventListener('click', function(){
    filtroActual = boton.dataset.filtro;
    botonesFiltro.forEach(b => b.classList.remove('activo'));
    boton.classList.add('activo');
    render();
  });
});

/**
 * Devuelve las tareas que deben mostrarse,
 * aplicando el filtro activo y el texto de búsqueda.
 * @returns {Array<Object>} Tareas visibles.
 */
function obtenerTareasVisibles(){
  let visibles = tareas;

  // Filtro por estado
  if(filtroActual === 'pendientes') visibles = visibles.filter(t => !t.completada);
  else if(filtroActual === 'completadas') visibles = visibles.filter(t => t.completada);

  // NUEVO: filtro por texto del buscador
  if(textoBusqueda !== ''){
    visibles = visibles.filter(t => t.texto.toLowerCase().includes(textoBusqueda));
  }

  return visibles;
}

/**
 * Dibuja en pantalla la lista de tareas visibles.
 * Crea cada <li> con su texto, botón de editar y botón de borrar.
 * @returns {void}
 */
function render(){
  lista.innerHTML = '';
  const visibles = obtenerTareasVisibles();

  visibles.forEach(function(tarea){
    const li = document.createElement('li');
    if(tarea.completada) li.classList.add('completada');

    // Texto de la tarea
    const span = document.createElement('span');
    span.className = 'texto';
    span.textContent = tarea.texto;
    li.appendChild(span);

    // Al hacer clic en la tarea, se marca como completada / pendiente
    li.addEventListener('click', function(){
      tarea.completada = !tarea.completada;
      guardarTareas();
      render();
    });

    // Contenedor de los botones de acción
    const acciones = document.createElement('div');
    acciones.style.display = 'flex';
    acciones.style.gap = '4px';

    // NUEVO: botón de editar
    const btnEditar = document.createElement('button');
    btnEditar.textContent = '✏️';
    btnEditar.addEventListener('click', function(e){
      e.stopPropagation();   // Evita marcar como completada al editar
      editarTarea(tarea);
    });

    // Botón de borrar
    const btnBorrar = document.createElement('button');
    btnBorrar.className = 'borrar';
    btnBorrar.textContent = '🗑️';
    btnBorrar.addEventListener('click', function(e){
      e.stopPropagation();
      tareas = tareas.filter(t => t.id !== tarea.id);
      guardarTareas();
      render();
    });

    acciones.appendChild(btnEditar);
    acciones.appendChild(btnBorrar);
    li.appendChild(acciones);
    lista.appendChild(li);
  });

  actualizarStats();
}

/**
 * NUEVO: Edita el texto de una tarea.
 * Muestra una ventana para escribir el nuevo texto.
 * @param {Object} tarea - La tarea a editar.
 * @returns {void}
 */
function editarTarea(tarea){
  const nuevoTexto = prompt('Edita tu tarea:', tarea.texto);
  if(nuevoTexto !== null && nuevoTexto.trim() !== ''){
    tarea.texto = nuevoTexto.trim();
    guardarTareas();
    render();
  }
}

/**
 * Actualiza los contadores de estadísticas (total, pendientes y completadas).
 * @returns {void}
 */
function actualizarStats(){
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  statTotal.textContent = total;
  statPendientes.textContent = total - completadas;
  statCompletadas.textContent = completadas;
}

// Dibuja la lista al cargar la página
render();