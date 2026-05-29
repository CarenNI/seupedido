const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');

router.get('/', pedidoController.listar);
router.get('/:id', pedidoController.buscarPorId);
router.get('/cliente/:cliente_id', pedidoController.listarPorCliente);
router.get('/feirante/:feirante_id', pedidoController.listarPorFeirante);
router.post('/', pedidoController.criar);
router.patch('/:id/status', pedidoController.atualizarStatus);
router.delete('/:id', pedidoController.excluir);

module.exports = router;