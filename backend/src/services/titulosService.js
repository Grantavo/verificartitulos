const pool = require('../config/database');
const { hashCodigo } = require('../utils/hashCodigo');

async function verificarTitulo(codigo) {
  const hash = hashCodigo(codigo);
  
  const query = `
    SELECT 
      nombre_titular AS "nombreTitular",
      documento_enmascarado AS "documentoEnmascarado",
      programa,
      titulo_otorgado AS "tituloOtorgado",
      TO_CHAR(fecha_grado, 'YYYY-MM-DD') AS "fechaGrado",
      numero_acta AS "numeroActa",
      numero_registro AS "numeroRegistro",
      estado
    FROM titulos
    WHERE codigo_verificacion_hash = $1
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
      hash_pdf
    FROM titulos
    WHERE codigo_verificacion_hash = $1
  `;
  
  const result = await pool.query(query, [hash]);
  
  if (result.rows.length === 0) {
    return null;
  }
  
  return result.rows[0];
}

module.exports = { verificarTitulo, obtenerDocumentoTitulo };
