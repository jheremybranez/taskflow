// "Base de datos" temporal en memoria (se reinicia al apagar el servidor)
let tareas = [
  { id: 1, texto: "Aprender Node.js", completada: false },
  { id: 2, texto: "Crear mi primer backend", completada: true }
];
let siguienteId = 3;

// Devuelve todas las tareas
function obtenerTodas() {
  return tareas;
}

// Crea una tarea nueva
function crearTarea(texto) {
  const nueva = { id: siguienteId++, texto, completada: false };
  tareas.push(nueva);
  return nueva;
}

// Actualiza una tarea (su texto o si está completada)
function actualizarTarea(id, cambios) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) {
    throw new Error('NOT_FOUND');
  }
  if (cambios.texto !== undefined) tarea.texto = cambios.texto;
  if (cambios.completada !== undefined) tarea.completada = cambios.completada;
  return tarea;
}

// Elimina una tarea por su id
function eliminarTarea(id) {
  const index = tareas.findIndex(t => t.id === id);
  if (index === -1) {
    throw new Error('NOT_FOUND');
  }
  tareas.splice(index, 1);
}

module.exports = { obtenerTodas, crearTarea, actualizarTarea, eliminarTarea };