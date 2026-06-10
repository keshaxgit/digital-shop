import { query } from '../config/database.js';

export const OrderModel = {
  async create(userId, totalAmount, paymentId = '') {
    const result = await query(
      'INSERT INTO orders (user_id, total_amount, payment_id) VALUES ($1, $2, $3) RETURNING *',
      [userId, totalAmount, paymentId]
    );
    return result.rows[0];
  },

  async addOrderItem(orderId, productId, quantity, price) {
    await query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
      [orderId, productId, quantity, price]
    );
  },

  async findByUser(userId) {
    const result = await query(
      `SELECT orders.*,
              json_agg(json_build_object(
                'id', order_items.id,
                'product_id', order_items.product_id,
                'quantity', order_items.quantity,
                'price', order_items.price,
                'title', products.title
              )) as items
       FROM orders
       LEFT JOIN order_items ON orders.id = order_items.order_id
       LEFT JOIN products ON order_items.product_id = products.id
       WHERE orders.user_id = $1
       GROUP BY orders.id
       ORDER BY orders.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  async findById(id) {
    const result = await query('SELECT * FROM orders WHERE id = $1', [id]);
    return result.rows[0];
  },

  async updateStatus(id, status) {
    const result = await query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await query(
      `SELECT orders.*, users.email
       FROM orders
       LEFT JOIN users ON orders.user_id = users.id
       ORDER BY orders.created_at DESC`
    );
    return result.rows;
  }
};