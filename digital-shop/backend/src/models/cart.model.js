import { query } from '../config/database.js';

export const CartModel = {
  async getItems(userId) {
    const result = await query(
      `SELECT cart_items.id, cart_items.quantity, products.id as product_id,
              products.title, products.price, products.image_url
       FROM cart_items
       JOIN products ON cart_items.product_id = products.id
       WHERE cart_items.user_id = $1`,
      [userId]
    );
    return result.rows;
  },

  async addItem(userId, productId, quantity = 1) {
    const result = await query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET quantity = cart_items.quantity + $3
       RETURNING *`,
      [userId, productId, quantity]
    );
    return result.rows[0];
  },

  async updateQuantity(id, userId, quantity) {
    const result = await query(
      'UPDATE cart_items SET quantity = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [quantity, id, userId]
    );
    return result.rows[0];
  },

  async removeItem(id, userId) {
    const result = await query(
      'DELETE FROM cart_items WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, userId]
    );
    return result.rows[0];
  },

  async clearCart(userId) {
    await query('DELETE FROM cart_items WHERE user_id = $1', [userId]);
  },

  async getTotal(userId) {
    const result = await query(
      `SELECT SUM(products.price * cart_items.quantity) as total
       FROM cart_items
       JOIN products ON cart_items.product_id = products.id
       WHERE cart_items.user_id = $1`,
      [userId]
    );
    return result.rows[0]?.total || 0;
  }
};