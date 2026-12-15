const express = require('express');
const router = express.Router();
const servicio = require('./tarea.service');

// GET /api/v1/tareas  → devuelve todas las tareas
router.get('/', (req, res) => {
  res.json(servicio.obtenerTodas());
});

// POST /api/v1/tareas  → crea una tarea nueva
router.post('/', (req, res) => {
  const { texto } = req.body;
  if (!texto || texto.trim() === '') {
    return res.status(400).json({ error: 'El texto es obligatorio' });
  }
  const nueva = servicio.crearTarea(texto);
  res.status(201).json(nueva);
});

// PUT /api/v1/tareas/:id  → actualiza una tarea (completar o editar)
router.put('/:id', (req, res) => {
  try {
    const actualizada = servicio.actualizarTarea(Number(req.params.id), req.body);
    res.json(actualizada);
  } catch (error) {
    res.status(404).json({ error: 'Tarea no encontrada' });
  }
});

// DELETE /api/v1/tareas/:id  → elimina una tarea
router.delete('/:id', (req, res) => {
  try {
    servicio.eliminarTarea(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ error: 'Tarea no encontrada' });
  }
});

module.exports = router;