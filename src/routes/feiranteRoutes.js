const express = require('express');
const router = express.Router();
const feiranteController = require('../controllers/feiranteController');

router.get('/', feiranteController.listar);
router.get('/:id', feiranteController.buscarPorId);
router.post('/', feiranteController.criar);
router.put('/:id', feiranteController.atualizar);
router.delete('/:id', feiranteController.excluir);

module.exports = router;