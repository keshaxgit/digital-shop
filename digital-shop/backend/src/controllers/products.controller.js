import { ProductModel } from '../models/product.model.js';

export const ProductsController = {
  async getAll(req, res) {
    try {
      const { category, search, page = 1, limit = 20 } = req.query;
      
      const filters = {};
      if (category) filters.category = category;
      if (search) filters.search = search;
      filters.limit = parseInt(limit);
      filters.offset = (parseInt(page) - 1) * parseInt(limit);

      const products = await ProductModel.findAll(filters);
      res.json({ products });
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async getById(req, res) {
    try {
      const product = await ProductModel.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json({ product });
    } catch (error) {
      console.error('Get product error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async getCategories(req, res) {
    try {
      const categories = await ProductModel.getCategories();
      res.json({ categories });
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
};