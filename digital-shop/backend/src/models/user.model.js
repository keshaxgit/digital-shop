import { query } from '../config/database.js';

export const UserModel = {
  async findByEmail(email) {
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0];
  },

  async findById(id) {
    const result = await query('SELECT id, email, name, is_admin, created_at FROM users WHERE id = $1', [id]);
    return result.rows[0];
  },

 async create(email, passwordHash, isAdmin = false) {
    const result = await query(
      'INSERT INTO users (email, password_hash, is_admin) VALUES ($1, $2, $3) RETURNING id, email, name, is_admin, created_at',
      [email, passwordHash, isAdmin]
    );
    return result.rows[0];
  },

  async updateName(id, name) {
    const result = await query(
      'UPDATE users SET name = $1 WHERE id = $2 RETURNING id, email, name, is_admin, created_at',
      [name, id]
    );
    return result.rows[0];
  }
};