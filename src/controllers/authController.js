const Feirante = require('../models/feirante');
const Administrador = require('../models/administrador');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'seupedido_secret_key_2024';

const authController = {
  loginFeirante: async (req, res) => {
    try {
      const { email, senha } = req.body;
      const feirante = await Feirante.findByEmail(email);
      if (!feirante) return res.status(401).json({ erro: 'Email ou senha inválidos' });

      const senhaValida = await bcrypt.compare(senha, feirante.senha);
      if (!senhaValida) return res.status(401).json({ erro: 'Email ou senha inválidos' });

      const token = jwt.sign({ id: feirante.id, tipo: 'feirante' }, JWT_SECRET, { expiresIn: '7d' });
      res.json({ token, usuario: { id: feirante.id, nome: feirante.nome, email: feirante.email, tipo: 'feirante' } });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao fazer login' });
    }
  },

  loginAdmin: async (req, res) => {
    try {
      const { email, senha } = req.body;
      const admin = await Administrador.findByEmail(email);
      if (!admin) return res.status(401).json({ erro: 'Email ou senha inválidos' });

      const senhaValida = await bcrypt.compare(senha, admin.senha);
      if (!senhaValida) return res.status(401).json({ erro: 'Email ou senha inválidos' });

      const token = jwt.sign({ id: admin.id, tipo: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
      res.json({ token, usuario: { id: admin.id, nome: admin.nome, email: admin.email, tipo: 'admin' } });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao fazer login' });
    }
  }
};

module.exports = authController;