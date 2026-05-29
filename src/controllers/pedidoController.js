const Pedido = require('../models/pedido');
const ItemPedido = require('../models/itemPedido');
const HistoricoStatus = require('../models/historicoStatus');

const pedidoController = {
  listar: async (req, res) => {
    try {
      const pedidos = await Pedido.findAll();
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar pedidos' });
    }
  },

  buscarPorId: async (req, res) => {
    try {
      const pedido = await Pedido.findById(req.params.id);
      if (!pedido) return res.status(404).json({ erro: 'Pedido não encontrado' });
      const itens = await ItemPedido.findByPedido(pedido.id);
      res.json({ ...pedido, itens });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao buscar pedido' });
    }
  },

  listarPorCliente: async (req, res) => {
    try {
      const pedidos = await Pedido.findByCliente(req.params.cliente_id);
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar pedidos do cliente' });
    }
  },

  listarPorFeirante: async (req, res) => {
    try {
      const pedidos = await Pedido.findByFeirante(req.params.feirante_id);
      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao listar pedidos do feirante' });
    }
  },

  criar: async (req, res) => {
    try {
      const { cliente_id, feirante_id, itens } = req.body;

      let total = 0;
      const itensComPreco = [];

      for (const item of itens) {
        const Produto = require('../models/produto');
        const produto = await Produto.findById(item.produto_id);
        if (!produto) return res.status(404).json({ erro: `Produto ${item.produto_id} não encontrado` });
        const preco_unitario = Number(produto.preco);
        itensComPreco.push({ produto_id: item.produto_id, quantidade: item.quantidade, preco_unitario });
        total += preco_unitario * item.quantidade;
      }

      const pedido = await Pedido.create({ cliente_id, feirante_id, total });

      for (const item of itensComPreco) {
        await ItemPedido.create({ pedido_id: pedido.id, ...item });
      }

      await HistoricoStatus.create({ pedido_id: pedido.id, status: 'pendente' });

      const pedidoCompleto = await Pedido.findById(pedido.id);
      const itensSalvos = await ItemPedido.findByPedido(pedido.id);
      res.status(201).json({ ...pedidoCompleto, itens: itensSalvos });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao criar pedido' });
    }
  },

  atualizarStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const pedido = await Pedido.updateStatus(req.params.id, status);
      if (!pedido) return res.status(404).json({ erro: 'Pedido não encontrado' });
      await HistoricoStatus.create({ pedido_id: pedido.id, status });
      res.json(pedido);
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao atualizar status' });
    }
  },

  excluir: async (req, res) => {
    try {
      const result = await Pedido.delete(req.params.id);
      if (!result) return res.status(404).json({ erro: 'Pedido não encontrado' });
      res.json({ mensagem: 'Pedido excluído com sucesso' });
    } catch (error) {
      res.status(500).json({ erro: 'Erro ao excluir pedido' });
    }
  }
};

module.exports = pedidoController;