const pool = require('../../database/database');

const ItemPedido = {
  findByPedido: async (pedido_id) => {
    const result = await pool.query(
      `SELECT ip.*, p.nome as produto_nome, p.foto as produto_foto
       FROM itens_pedido ip
       JOIN produtos p ON p.id = ip.produto_id
       WHERE ip.pedido_id = $1 ORDER BY ip.id`,
      [pedido_id]
    );
    return result.rows;
  },

  create: async ({ pedido_id, produto_id, quantidade, preco_unitario }) => {
    const result = await pool.query(
      'INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES ($1, $2, $3, $4) RETURNING *',
      [pedido_id, produto_id, quantidade, preco_unitario]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM itens_pedido WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = ItemPedido;