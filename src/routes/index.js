const express = require('express');
const router = express.Router();

router.use('/feirantes', require('./feiranteRoutes'));
router.use('/clientes', require('./clienteRoutes'));
router.use('/produtos', require('./produtoRoutes'));
router.use('/pedidos', require('./pedidoRoutes'));
router.use('/auth', require('./authRoutes'));

module.exports = router;