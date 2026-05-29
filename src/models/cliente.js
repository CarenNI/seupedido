const pool = require('../../database/database');

const Cliente = {
  findAll: async () => {
    const result = await pool.query('SELECT * FROM clientes ORDER BY nome');
    return result.rows;
  },

  findById: async (id) => {
    const result = await pool.query('SELECT * FROM clientes WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  findByTelefone: async (telefone) => {
    const result = await pool.query('SELECT * FROM clientes WHERE telefone = $1', [telefone]);
    return result.rows[0] || null;
  },

  create: async ({ nome, telefone }) => {
    const result = await pool.query(
      'INSERT INTO clientes (nome, telefone) VALUES ($1, $2) RETURNING *',
      [nome, telefone]
    );
    return result.rows[0];
  },

  update: async (id, { nome, telefone }) => {
    const result = await pool.query(
      'UPDATE clientes SET nome = $1, telefone = $2 WHERE id = $3 RETURNING *',
      [nome, telefone, id]
    );
    return result.rows[0] || null;
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM clientes WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = Cliente;