import { ProductModel } from '../models/product.model.js';
import { OrderModel } from '../models/order.model.js';

export const AdminController = {
  async createProduct(req, res) {
    try {
      const { title, description = '', price, image_url = '', category = 'other', file_url = '' } = req.body;

      if (!title || !price) {
        return res.status(400).json({ error: 'Title and price required' });
      }

      const product = await ProductModel.create({
        title,
        description,
        price,
        image_url,
        category,
        file_url
      });

      res.status(201).json({ product });
    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async updateProduct(req, res) {
    try {
      const product = await ProductModel.update(req.params.id, req.body);
      
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.json({ product });
    } catch (error) {
      console.error('Update product error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async deleteProduct(req, res) {
    try {
      const product = await ProductModel.delete(req.params.id);
      
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.json({ message: 'Product deleted' });
    } catch (error) {
      console.error('Delete product error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async getOrders(req, res) {
    try {
      const orders = await OrderModel.findAll();
      res.json({ orders });
    } catch (error) {
      console.error('Get orders error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async updateOrderStatus(req, res) {
    try {
      const { status } = req.body;
      const order = await OrderModel.updateStatus(req.params.id, status);
      
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      res.json({ order });
    } catch (error) {
      console.error('Update order error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
};