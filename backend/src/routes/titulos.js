const express = require('express');
const router = express.Router();
const titulosController = require('../controllers/titulosController');

router.post('/verificar', titulosController.verificar);

module.exports = router;
