const express = require('express');
const app = express();

app.use(express.json());

// Configuración CORS manual
app.use((req, res, next) => {
  const allowedOrigin = process.env.FRONTEND_ORIGIN;
  const requestOrigin = req.headers.origin;
  
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  } else if (requestOrigin && (requestOrigin.startsWith('http://localhost:') || requestOrigin.startsWith('http://127.0.0.1:'))) {
    // Modo desarrollo: permitir localhost/127.0.0.1 si no hay FRONTEND_ORIGIN
    res.setHeader('Access-Control-Allow-Origin', requestOrigin);
  }
  
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});
// Verificación de salud del backend
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Rutas
const titulosRoutes = require('./routes/titulos');
app.use('/api/titulos', titulosRoutes);

module.exports = app;
