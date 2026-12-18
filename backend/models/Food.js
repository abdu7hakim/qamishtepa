const pool = require('../db');

const Food = {
  getAll: async () => {
    const res = await pool.query('SELECT * FROM foods ORDER BY created_at DESC');
    return res.rows;
  },
  create: async (food) => {
    const res = await pool.query(
      'INSERT INTO foods (name, description, price, category, image, tag, is_available) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [food.name, food.description, food.price, food.category, food.image, food.tag || '', food.isAvailable !== false]
    );
    return res.rows[0];
  },
  delete: async (id) => {
    await pool.query('DELETE FROM foods WHERE id = $1', [id]);
  }
};

module.exports = Food;