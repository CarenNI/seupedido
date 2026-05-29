const pool = require('../../database/database');

const Administrador = {
  findAll: async () => {
    const result = await pool.query('SELECT id, nome, email, created_at FROM administradores ORDER BY nome');
    return result.rows;
  },

  findById: async (id) => {
    const result = await pool.query('SELECT id, nome, email, created_at FROM administradores WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  findByEmail: async (email) => {
    const result = await pool.query('SELECT * FROM administradores WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  create: async ({ nome, email, senha }) => {
    const result = await pool.query(
      'INSERT INTO administradores (nome, email, senha) VALUES ($1, $2, $3) RETURNING id, nome, email, created_at',
      [nome, email, senha]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM administradores WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = Administrador;