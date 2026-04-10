const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
const duenosRoutes = require('./routes/duenos');
const mascotasRoutes = require('./routes/mascotas');

app.use('/api/duenos', duenosRoutes);
app.use('/api/mascotas', mascotasRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});