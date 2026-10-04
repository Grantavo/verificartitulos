const buildVerifyUrl = (codigo) => {
  if (!codigo || typeof codigo !== 'string' || codigo.trim() === '') {
    throw new Error('Código de verificación inválido o vacío.');
  }

  const cleanCodigo = codigo.trim();
  if (cleanCodigo.length > 200) {
    throw new Error('El código de verificación excede la longitud máxima permitida (200 caracteres).');
  }

  const baseUrl = process.env.PUBLIC_VERIFY_BASE_URL;
  if (!baseUrl) {
    throw new Error('PUBLIC_VERIFY_BASE_URL no está configurada en las variables de entorno.');
  }

  // Ensure baseUrl doesn't end with a question mark and handles trailing slash
  const urlObj = new URL(baseUrl);
  urlObj.searchParams.set('codigo', cleanCodigo);

  return urlObj.toString();
};

module.exports = buildVerifyUrl;
