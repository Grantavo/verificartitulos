require('dotenv').config();
const app = require('./app');
const pool = require('./config/database');

const PORT = process.env.PORT || 3000;

// Verificar conexión a DB antes de arrancar (se captura el error si no hay DB disponible, no interrumpe la app)
pool.query('SELECT NOW()')
  .then(() => console.log('Conexión a PostgreSQL establecida correctamente.'))
  .catch(err => console.error('Advertencia: No se pudo conectar a PostgreSQL.', err.message));

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en el puerto ${PORT}`);
});
