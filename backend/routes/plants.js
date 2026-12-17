import express from 'express';
import pool from '../db.js';

const router = express.Router();


// GET /api/plants?search=aloe&category=Herb&sunlight=Low&water=Low&difficulty=Easy&pet_safe=true&max_price=800
router.get('/', async (req, res) => {
  try {
const { search, category, sunlight, water, difficulty, pet_safe, max_price, sort } = req.query;

    const conditions = []; // pieces of the WHERE part
    const values = [];     // values that go into $1, $2, ...

    if (search) {
      values.push(`%${search}%`);
      conditions.push(`name ILIKE $${values.length}`);
    }
    if (category) {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }
    if (sunlight) {
      values.push(sunlight);
      conditions.push(`sunlight = $${values.length}`);
    }
    if (water) {
      values.push(water);
      conditions.push(`water = $${values.length}`);
    }
    if (difficulty) {
      values.push(difficulty);
      conditions.push(`difficulty = $${values.length}`);
    }
    if (max_price) {
      values.push(max_price);
      conditions.push(`price <= $${values.length}`);
    }
    if (pet_safe === 'true') {
      conditions.push('pet_safe = true');
    }

    const where = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';
    // only these exact options are allowed, so nobody can inject SQL through "sort"
const sortOptions = {
  price_asc: 'price ASC',
  price_desc: 'price DESC',
  name: 'name ASC',
};
const orderBy = sortOptions[sort] || 'id';

const result = await pool.query(`SELECT * FROM plants ${where} ORDER BY ${orderBy}`, values);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong on the server' });
  }
});

// GET /api/plants/3
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM plants WHERE id = $1', [req.params.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong on the server' });
  }
});

export default router;