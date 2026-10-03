const express = require('express');
const router = express.Router();
const titulosController = require('../controllers/titulosController');

router.post('/verificar', titulosController.verificar);
router.post('/descargar', titulosController.descargar);

module.exports = router;
