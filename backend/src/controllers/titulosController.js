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

module.exports = { verificar };
