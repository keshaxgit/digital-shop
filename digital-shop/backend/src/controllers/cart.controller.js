import { CartModel } from '../models/cart.model.js';

export const CartController = {
  async getItems(req, res) {
    try {
      const items = await CartModel.getItems(req.user.id);
      const total = await CartModel.getTotal(req.user.id);
      res.json({ items, total });
    } catch (error) {
      console.error('Get cart error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  async addItem(req, res) {
    try {
      const { product_id, quantity } = req.body;
      const qty = quantity || 1;

      if (!product_id) {
        return res.status(400).json({ error: 'Product ID required' });
      }

      const item = await CartModel.addItem(req.user.id, product_id, qty);
      const items = await CartModel.getItems(req.user.id);
      const total = await CartModel.getTotal(req.user.id);
      
      res.json({ item, items, total });
    } catch (error) {
      console.error('Add to cart error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  async updateItem(req, res) {
    try {
      const { quantity } = req.body;
      const item = await CartModel.updateQuantity(req.params.id, req.user.id, quantity);
      
      if (!item) {
        return res.status(404).json({ error: 'Item not found' });
      }

      const items = await CartModel.getItems(req.user.id);
      const total = await CartModel.getTotal(req.user.id);
      
      res.json({ item, items, total });
    } catch (error) {
      console.error('Update cart error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  async removeItem(req, res) {
    try {
      const item = await CartModel.removeItem(req.params.id, req.user.id);
      
      if (!item) {
        return res.status(404).json({ error: 'Item not found' });
      }

      const items = await CartModel.getItems(req.user.id);
      const total = await CartModel.getTotal(req.user.id);
      
      res.json({ items, total });
    } catch (error) {
      console.error('Remove from cart error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  async clearCart(req, res) {
    try {
      await CartModel.clearCart(req.user.id);
      res.json({ items: [], total: 0 });
    } catch (error) {
      console.error('Clear cart error:', error);
      res.status(500).json({ error: error.message });
    }
  }
};