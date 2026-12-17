import express from 'express';
import pool from '../db.js';

const router = express.Router();

// POST /api/orders
// body: { customer_name, phone, address, items: [{ plant_id: 1, quantity: 2 }] }
router.post('/', async (req, res) => {
  const { customer_name, phone, address, items } = req.body;

  // 1. Simple validation
  if (!customer_name || !phone || !address) {
    return res.status(400).json({ message: 'Please fill in name, phone and address' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Your cart is empty' });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN'); // start: all steps succeed or none do

    // 2. Check stock and calculate total using prices from the database
    let total = 0;
    const lines = [];

    for (const item of items) {
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        throw new Error('Invalid quantity');
      }

      const result = await client.query('SELECT * FROM plants WHERE id = $1', [item.plant_id]);
      const plant = result.rows[0];

      if (!plant) throw new Error('Plant not found');
      if (plant.stock < item.quantity) throw new Error(`Not enough stock for ${plant.name}`);

      total += plant.price * item.quantity;
      lines.push({ plant, quantity: item.quantity });
    }

    // delivery fee: free from Rs 2000, otherwise Rs 200
const deliveryFee = total >= 2000 ? 0 : 200;
total += deliveryFee;
    // 3. Save the order
    const orderResult = await client.query(
      'INSERT INTO orders (customer_name, phone, address, total) VALUES ($1, $2, $3, $4) RETURNING id',
      [customer_name, phone, address, total]
    );
    const orderId = orderResult.rows[0].id;

    // 4. Save each item and reduce stock
    for (const line of lines) {
      await client.query(
        'INSERT INTO order_items (order_id, plant_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [orderId, line.plant.id, line.quantity, line.plant.price]
      );
      await client.query('UPDATE plants SET stock = stock - $1 WHERE id = $2', [
        line.quantity,
        line.plant.id,
      ]);
    }

    await client.query('COMMIT');
    res.status(201).json({ message: 'Order placed!', order_id: orderId, total });
  } catch (err) {
    await client.query('ROLLBACK'); // undo everything if something failed
    res.status(400).json({ message: err.message });
  } finally {
    client.release();
  }
});

export default router;