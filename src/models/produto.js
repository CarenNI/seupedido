const pool = require('../../database/database'); 

const Produto = {
  findAll: async () => {
    const result = await pool.query('SELECT * FROM produtos ORDER BY nome');
    return result.rows;
  },

  findById: async (id) => {
    const result = await pool.query('SELECT * FROM produtos WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  findByFeirante: async (feirante_id) => {
    const result = await pool.query('SELECT * FROM produtos WHERE feirante_id = $1 ORDER BY nome', [feirante_id]);
    return result.rows;
  },

  create: async ({ feirante_id, nome, descricao, preco, foto, disponivel }) => {
    const result = await pool.query(
      `INSERT INTO produtos (feirante_id, nome, descricao, preco, foto, disponivel)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [feirante_id, nome, descricao, preco, foto, disponivel ?? true]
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
      `UPDATE produtos SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  updateDisponibilidade: async (id, disponivel) => {
    const result = await pool.query(
      'UPDATE produtos SET disponivel = $1 WHERE id = $2 RETURNING *',
      [disponivel, id]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM produtos WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
};

module.exports = Produto;