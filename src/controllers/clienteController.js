const Cliente = require('../models/cliente');

const clienteController = {
  listar: async (req, res) => {
    try {
      const clientes = await Cliente.findAll();
      res.json(clientes);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar clientes' });
    }
  },

  buscarPorId: async (req, res) => {
    try {
      const cliente = await Cliente.findById(req.params.id);
      if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
      res.json(cliente);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar cliente' });
    }
  },

  buscarOuCriar: async (req, res) => {
    try {
      const { nome, telefone } = req.body;
      let cliente = await Cliente.findByTelefone(telefone);
      if (cliente) return res.json(cliente);
      cliente = await Cliente.create({ nome, telefone });
      res.status(201).json(cliente);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao criar/buscar cliente' });
    }
  },

  atualizar: async (req, res) => {
    try {
      const cliente = await Cliente.update(req.params.id, req.body);
      if (!cliente) return res.status(404).json({ erro: 'Cliente não encontrado' });
      res.json(cliente);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao atualizar cliente' });
    }
  },

  excluir: async (req, res) => {
    try {
      const result = await Cliente.delete(req.params.id);
      if (!result) return res.status(404).json({ erro: 'Cliente não encontrado' });
      res.json({ mensagem: 'Cliente excluído com sucesso' });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao excluir cliente' });
    }
  }
};

module.exports = clienteController;