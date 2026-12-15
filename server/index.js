const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Conectamos las rutas de tareas
const tareasRoutes = require('./src/tarea.routes');
app.use('/api/v1/tareas', tareasRoutes);

// Ruta de prueba para ver que el servidor vive
app.get('/api/v1/health', (req, res) => {
  res.json({ estado: 'ok', mensaje: 'Servidor de TaskFlow funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor de TaskFlow escuchando en http://localhost:${PORT}`);
});