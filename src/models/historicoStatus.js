const pool = require('../../database/database');

const HistoricoStatus = {
  findByPedido: async (pedido_id) => {
    const result = await pool.query(
      'SELECT * FROM historico_status WHERE pedido_id = $1 ORDER BY created_at DESC',
      [pedido_id]
    );
    return result.rows;
  },

  create: async ({ pedido_id, status }) => {
    const result = await pool.query(
      'INSERT INTO historico_status (pedido_id, status) VALUES ($1, $2) RETURNING *',
      [pedido_id, status]
    );
    return result.rows[0];
  }
};

module.exports = HistoricoStatus;