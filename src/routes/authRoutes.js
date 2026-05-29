const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login/feirante', authController.loginFeirante);
router.post('/login/admin', authController.loginAdmin);

module.exports = router;