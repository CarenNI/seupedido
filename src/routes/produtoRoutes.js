const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

router.get('/', produtoController.listar);
router.get('/:id', produtoController.buscarPorId);
router.get('/feirante/:feirante_id', produtoController.listarPorFeirante);
router.post('/', produtoController.criar);
router.put('/:id', produtoController.atualizar);
router.patch('/:id/disponibilidade', produtoController.alternarDisponibilidade);
router.delete('/:id', produtoController.excluir);

module.exports = router;