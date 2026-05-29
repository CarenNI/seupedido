const Produto = require('../models/produto');

const produtoController = {
  listar: async (req, res) => {
    try {
      const produtos = await Produto.findAll();
      res.json(produtos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar produtos' });
    }
  },

  buscarPorId: async (req, res) => {
    try {
      const produto = await Produto.findById(req.params.id);
      if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
      res.json(produto);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar produto' });
    }
  },

  listarPorFeirante: async (req, res) => {
    try {
      const produtos = await Produto.findByFeirante(req.params.feirante_id);
      res.json(produtos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar produtos do feirante' });
    }
  },

  criar: async (req, res) => {
    try {
      const produto = await Produto.create(req.body);
      res.status(201).json(produto);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao criar produto' });
    }
  },

  atualizar: async (req, res) => {
    try {
      const produto = await Produto.update(req.params.id, req.body);
      if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
      res.json(produto);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao atualizar produto' });
    }
  },

  alternarDisponibilidade: async (req, res) => {
    try {
      const { disponivel } = req.body;
      const produto = await Produto.updateDisponibilidade(req.params.id, disponivel);
      if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
      res.json(produto);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao alterar disponibilidade' });
    }
  },

  excluir: async (req, res) => {
    try {
      const result = await Produto.delete(req.params.id);
      if (!result) return res.status(404).json({ erro: 'Produto não encontrado' });
      res.json({ mensagem: 'Produto excluído com sucesso' });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao excluir produto' });
    }
  }
};

module.exports = produtoController;