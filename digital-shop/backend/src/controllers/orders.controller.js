import { OrderModel } from '../models/order.model.js';
import { CartModel } from '../models/cart.model.js';

export const OrdersController = {
  async create(req, res) {
    try {
      const cartItems = await CartModel.getItems(req.user.id);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
      }

      const totalAmount = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.price) * item.quantity,
        0
      );

      const order = await OrderModel.create(req.user.id, totalAmount);

      for (const item of cartItems) {
        await OrderModel.addOrderItem(order.id, item.product_id, item.quantity, item.price);
      }

      await CartModel.clearCart(req.user.id);

      res.status(201).json({ order });
    } catch (error) {
      console.error('Create order error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async getUserOrders(req, res) {
    try {
      const orders = await OrderModel.findByUser(req.user.id);
      res.json({ orders });
    } catch (error) {
      console.error('Get orders error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
};