const pool = require('../../database/database');

const Feirante = {
  findAll: async () => {
    const result = await pool.query('SELECT id, nome, email, telefone, foto, created_at FROM feirantes ORDER BY nome');
    return result.rows;
  },

  findById: async (id) => {
    const result = await pool.query('SELECT id, nome, email, telefone, foto, created_at FROM feirantes WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  findByEmail: async (email) => {
    const result = await pool.query('SELECT * FROM feirantes WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  create: async ({ nome, email, senha, telefone, foto }) => {
    const result = await pool.query(
      `INSERT INTO feirantes (nome, email, senha, telefone, foto)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, nome, email, telefone, foto, created_at`,
      [nome, email, senha, telefone, foto]
    );
    return result.rows[0];
  },

  update: async (id, data) => {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(data)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE feirantes SET ${fields.join(', ')} WHERE id = $${idx} RETURNING id, nome, email, telefone, foto, created_at`,
      values
    );
    return result.rows[0] || null;
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM feirantes WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = Feirante;