const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

const generateQr = async (url, identifier) => {
  if (!url || !identifier) {
    throw new Error('URL e identificador son obligatorios para generar el QR.');
  }

  // Validate identifier (only alphanumeric and hyphens/underscores to prevent path traversal)
  if (!/^[a-zA-Z0-9_-]+$/.test(identifier)) {
    throw new Error('El identificador debe contener solo caracteres alfanuméricos, guiones o guiones bajos.');
  }

  const qrDir = path.resolve(__dirname, '../../storage/private/qr');
  
  if (!fs.existsSync(qrDir)) {
    fs.mkdirSync(qrDir, { recursive: true });
  }

  const filePath = path.join(qrDir, `${identifier}.png`);

  try {
    await QRCode.toFile(filePath, url, {
      color: {
        dark: '#000000',
        light: '#ffffff'
      },
      width: 300,
      margin: 2
    });

    return filePath;
  } catch (err) {
    throw new Error(`Error al generar el QR: ${err.message}`);
  }
};

module.exports = generateQr;
