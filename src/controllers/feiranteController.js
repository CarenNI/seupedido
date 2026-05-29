const Feirante = require('../models/feirante');
const bcrypt = require('bcryptjs');

const feiranteController = {
  listar: async (req, res) => {
    try {
      const feirantes = await Feirante.findAll();
      res.json(feirantes);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar feirantes' });
    }
  },

  buscarPorId: async (req, res) => {
    try {
      const feirante = await Feirante.findById(req.params.id);
      if (!feirante) return res.status(404).json({ erro: 'Feirante não encontrado' });
      res.json(feirante);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar feirante' });
    }
  },

  criar: async (req, res) => {
    try {
      const { nome, email, senha, telefone, foto } = req.body;
      const senhaHash = await bcrypt.hash(senha, 10);
      const feirante = await Feirante.create({ nome, email, senha: senhaHash, telefone, foto });
      res.status(201).json(feirante);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao criar feirante' });
    }
  },

  atualizar: async (req, res) => {
    try {
      const data = { ...req.body };
      if (data.senha) data.senha = await bcrypt.hash(data.senha, 10);
      const feirante = await Feirante.update(req.params.id, data);
      if (!feirante) return res.status(404).json({ erro: 'Feirante não encontrado' });
      res.json(feirante);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao atualizar feirante' });
    }
  },

  excluir: async (req, res) => {
    try {
      const result = await Feirante.delete(req.params.id);
      if (!result) return res.status(404).json({ erro: 'Feirante não encontrado' });
      res.json({ mensagem: 'Feirante excluído com sucesso' });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao excluir feirante' });
    }
  }
};

module.exports = feiranteController;