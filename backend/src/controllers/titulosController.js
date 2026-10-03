const titulosService = require('../services/titulosService');

async function verificar(req, res) {
  try {
    let { codigo } = req.body;
    
    if (!codigo || typeof codigo !== 'string') {
      return res.status(404).json({
        encontrado: false,
        mensaje: "No se encontró un título asociado al código suministrado."
      });
    }
    
    codigo = codigo.trim();
    
    if (codigo.length === 0 || codigo.length > 200) {
      return res.status(404).json({
        encontrado: false,
        mensaje: "No se encontró un título asociado al código suministrado."
      });
    }
    
    const titulo = await titulosService.verificarTitulo(codigo);
    
    if (!titulo) {
      return res.status(404).json({
        encontrado: false,
        mensaje: "No se encontró un título asociado al código suministrado."
      });
    }
    
    return res.status(200).json({
      encontrado: true,
      titulo
    });
    
  } catch (error) {
    console.error('Error al verificar título:', error);
    return res.status(500).json({
      error: "Error interno del servidor."
    });
  }
}

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

async function descargar(req, res) {
  try {
    let { codigo } = req.body;
    
    if (!codigo || typeof codigo !== 'string') {
      return res.status(404).json({ error: "No se encontró un título asociado al código suministrado." });
    }
    
    codigo = codigo.trim();
    
    if (codigo.length === 0 || codigo.length > 200) {
      return res.status(404).json({ error: "No se encontró un título asociado al código suministrado." });
    }
    
    const titulo = await titulosService.obtenerDocumentoTitulo(codigo);
    
    if (!titulo) {
      return res.status(404).json({ error: "No se encontró un título asociado al código suministrado." });
    }

    if (!titulo.documento_pdf) {
      return res.status(404).json({ error: "Documento no disponible." });
    }

    // Protección contra Path Traversal
    const basePath = path.resolve(__dirname, '../../storage/private/titulos');
    const targetPath = path.resolve(basePath, titulo.documento_pdf);

    if (!targetPath.startsWith(basePath)) {
      console.error('Intento de path traversal detectado');
      return res.status(404).json({ error: "Documento no disponible." });
    }

    if (!fs.existsSync(targetPath)) {
      console.error('El archivo físico no existe en:', targetPath);
      return res.status(404).json({ error: "Documento no disponible." });
    }

    // Verificación de integridad SHA-256 si hay hash almacenado
    if (titulo.hash_pdf) {
      const fileBuffer = await fs.promises.readFile(targetPath);
      const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
      
      if (fileHash !== titulo.hash_pdf) {
        console.error(`Inconsistencia de hash en documento PDF. Esperado: ${titulo.hash_pdf}, Obtenido: ${fileHash}`);
        return res.status(500).json({ error: "Error interno del servidor." });
      }
    }

    // Enviar archivo
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="titulo.pdf"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const fileStream = fs.createReadStream(targetPath);
    fileStream.pipe(res);

  } catch (error) {
    console.error('Error al descargar título:', error);
    return res.status(500).json({ error: "Error interno del servidor." });
  }
}

module.exports = { verificar, descargar };
