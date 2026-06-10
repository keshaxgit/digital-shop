import { UserModel } from '../models/user.model.js';

export const ProfileController = {
  async getProfile(req, res) {
    try {
      const user = await UserModel.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json({ user });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  async updateName(req, res) {
    try {
      const { name } = req.body;

      if (!name || name.trim().length === 0) {
        return res.status(400).json({ error: 'Name is required' });
      }

      if (name.length > 100) {
        return res.status(400).json({ error: 'Name must be under 100 characters' });
      }

      const user = await UserModel.updateName(req.user.id, name.trim());
      res.json({ user });
    } catch (error) {
      console.error('Update name error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
};