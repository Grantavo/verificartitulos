const pool = require('../config/database');
const { hashCodigo } = require('../utils/hashCodigo');

async function verificarTitulo(codigo) {
  const hash = hashCodigo(codigo);
  
  const query = `
    SELECT estado
    FROM titulos
    WHERE codigo_verificacion_hash = $1
      AND estado = 'VIGENTE'
  `;
  
  const result = await pool.query(query, [hash]);
  
  if (result.rows.length === 0) {
    return null;
  }
  
  return result.rows[0];
}

async function obtenerDocumentoTitulo(codigo) {
  const hash = hashCodigo(codigo);
  
  const query = `
    SELECT 
      documento_pdf,
      hash_pdf,
      estado
    FROM titulos
    WHERE codigo_verificacion_hash = $1
      AND estado = 'VIGENTE'
  `;
  
  const result = await pool.query(query, [hash]);
  
  if (result.rows.length === 0) {
    return null;
  }
  
  return result.rows[0];
}

module.exports = { verificarTitulo, obtenerDocumentoTitulo };
