const express = require('express');
const app = express();

app.use(express.json());

// Verificación de salud del backend
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Rutas
const titulosRoutes = require('./routes/titulos');
app.use('/api/titulos', titulosRoutes);

module.exports = app;
