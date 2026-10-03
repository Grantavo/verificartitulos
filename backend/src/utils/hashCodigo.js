const crypto = require('crypto');

function hashCodigo(codigo) {
  return crypto.createHash('sha256').update(codigo).digest('hex');
}

module.exports = { hashCodigo };
