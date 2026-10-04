require('dotenv').config();
const buildVerifyUrl = require('../src/utils/buildVerifyUrl');
const generateQr = require('../src/utils/generateQr');

async function main() {
  const args = process.argv.slice(2);
  let codigo = null;
  let nombre = null;

  for (const arg of args) {
    if (arg.startsWith('--codigo=')) {
      codigo = arg.split('=')[1];
    } else if (arg.startsWith('--nombre=')) {
      nombre = arg.split('=')[1];
    }
  }

  if (!codigo) {
    console.error('Error: Debe proporcionar un código usando --codigo=CODIGO');
    process.exit(1);
  }

  if (!nombre) {
    console.error('Error: Debe proporcionar un identificador usando --nombre=identificador');
    process.exit(1);
  }

  try {
    const finalUrl = buildVerifyUrl(codigo);
    console.log(`URL construida exitosamente:\n${finalUrl}\n`);

    const filePath = await generateQr(finalUrl, nombre);
    console.log(`Código QR generado y guardado de forma segura en:\n${filePath}`);
  } catch (error) {
    console.error(`Ocurrió un error al generar el QR: ${error.message}`);
    process.exit(1);
  }
}

main();
