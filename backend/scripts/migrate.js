require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function runMigrations() {
  if (!process.env.DATABASE_URL) {
    console.error('Error: DATABASE_URL no está definida. La migración real queda pendiente de disponer de PostgreSQL y de su URL de conexión.');
    process.exit(1);
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });

  try {
    await client.connect();
    console.log('Conectado a la base de datos para migraciones.');

    const migrationPath = path.join(__dirname, '../database/migrations/001_create_titulos.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');

    console.log('Ejecutando migración 001_create_titulos.sql...');
    await client.query(sql);
    console.log('Migración completada exitosamente.');

  } catch (error) {
    console.error('Error ejecutando migraciones:', error.message);
  } finally {
    await client.end();
  }
}

runMigrations();
