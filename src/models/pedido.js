const pool = require('../../database/database');

const Pedido = {
  findAll: async () => {
    const result = await pool.query('SELECT * FROM pedidos ORDER BY created_at DESC');
    return result.rows;
  },

  findById: async (id) => {
    const result = await pool.query('SELECT * FROM pedidos WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  findByCliente: async (cliente_id) => {
    const result = await pool.query('SELECT * FROM pedidos WHERE cliente_id = $1 ORDER BY created_at DESC', [cliente_id]);
    return result.rows;
  },

  findByFeirante: async (feirante_id) => {
    const result = await pool.query('SELECT * FROM pedidos WHERE feirante_id = $1 ORDER BY created_at DESC', [feirante_id]);
    return result.rows;
  },

  findByStatus: async (status) => {
    const result = await pool.query('SELECT * FROM pedidos WHERE status = $1 ORDER BY created_at DESC', [status]);
    return result.rows;
  },

  create: async ({ cliente_id, feirante_id, total }) => {
    const result = await pool.query(
      'INSERT INTO pedidos (cliente_id, feirante_id, total) VALUES ($1, $2, $3) RETURNING *',
      [cliente_id, feirante_id, total || 0]
    );
    return result.rows[0];
  },

  updateStatus: async (id, status) => {
    const result = await pool.query(
      'UPDATE pedidos SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM pedidos WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = Pedido;