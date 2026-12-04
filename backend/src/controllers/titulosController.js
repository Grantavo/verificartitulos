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

const crypto = require('crypto');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

function getBogotaDateParts(date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);

  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

function formatBogotaTimestamp(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return `${values.year}-${values.month}-${values.day} ${values.hour}:${values.minute} COT`;
}

function wrapText(text, font, fontSize, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';

  for (const word of words) {
    if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
      if (line) {
        lines.push(line);
        line = '';
      }

      let part = '';
      for (const character of word) {
        if (part && font.widthOfTextAtSize(`${part}${character}`, fontSize) > maxWidth) {
          lines.push(part);
          part = character;
        } else {
          part += character;
        }
      }
      line = part;
      continue;
    }

    const candidate = line ? `${line} ${word}` : word;

    if (line && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) {
    lines.push(line);
  }

  return lines;
}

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

    const { get } = await import('@vercel/blob');
    const blob = await get(titulo.documento_pdf, { access: 'private' });

    if (!blob?.stream) {
      return res.status(404).json({ error: "Documento no disponible." });
    }

    const chunks = [];
    for await (const chunk of blob.stream) {
      chunks.push(Buffer.from(chunk));
    }
    const fileBuffer = Buffer.concat(chunks);
    const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

    if (fileHash !== titulo.hash_pdf) {
      console.error('ERROR: Discrepancia de integridad SHA-256');
      return res.status(500).json({ error: "Error interno del servidor." });
    }

    const pdfDocument = await PDFDocument.load(fileBuffer);
    const font = await pdfDocument.embedFont(StandardFonts.Helvetica);
    const now = new Date();
    const dateParts = getBogotaDateParts(now);
    const timeParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Bogota',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(now);
    const timeValues = Object.fromEntries(timeParts.map(({ type, value }) => [type, value]));
    const downloadId = `DL-${dateParts.year}${dateParts.month}${dateParts.day}-${timeValues.hour}${timeValues.minute}${timeValues.second}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const markText = [
      'COPIA DESCARGADA DESDE TÍTULO SEGURO',
      `Descarga: ${formatBogotaTimestamp(now)}`,
      `Código: ${codigo}`,
      `ID descarga: ${downloadId}`,
      'Verifique en: titulos-universitasxxi.online/descargartitulo'
    ];

    for (const page of pdfDocument.getPages()) {
      const fontSize = 8;
      const lineHeight = 10;
      const leftMargin = 36;
      const bottomMargin = 54;
      const textInset = 8;
      const maxBlockWidth = Math.min(168, page.getWidth() - leftMargin - 36);
      const lines = markText.flatMap((text) =>
        wrapText(text, font, fontSize, maxBlockWidth - (textInset * 2))
      );

      lines.forEach((text, index) => {
        page.drawText(text, {
          x: leftMargin + textInset,
          y: bottomMargin + textInset + ((lines.length - index - 1) * lineHeight),
          size: fontSize,
          font,
          color: rgb(0, 0, 0)
        });
      });
    }

    const copyBuffer = Buffer.from(await pdfDocument.save());

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="titulo.pdf"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(copyBuffer);

  } catch (error) {
    console.error('Error al descargar título:', error);
    return res.status(500).json({ error: "Error interno del servidor." });
  }
}

module.exports = { verificar, descargar };
