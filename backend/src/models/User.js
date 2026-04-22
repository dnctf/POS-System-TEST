import { query } from '../config/database.js';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';

export const User = {
  // Get user by username
  getByUsername: async (username) => {
    const result = await query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    return result.rows[0] || null;
  },

  // Get user by ID
  getById: async (id) => {
    const result = await query(
      'SELECT id, username, email, full_name, role, status, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  // Create user
  create: async (userData) => {
    const { username, email, password, fullName, role = 'staff' } = userData;

    const hashedPassword = await bcryptjs.hash(password, 10);

    const result = await query(
      `INSERT INTO users (username, email, password, full_name, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, username, email, full_name, role, status, created_at`,
      [username, email, hashedPassword, fullName, role]
    );

    return result.rows[0];
  },

  // Verify password
  verifyPassword: async (plainPassword, hashedPassword) => {
    return bcryptjs.compare(plainPassword, hashedPassword);
  },

  // Generate JWT token
  generateToken: (userId, username, role) => {
    return jwt.sign(
      { userId, username, role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );
  },

  // Verify JWT token
  verifyToken: (token) => {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (error) {
      return null;
    }
  },

  // Get all users
  getAll: async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const result = await query(
      `SELECT id, username, email, full_name, role, status, created_at 
       FROM users 
       ORDER BY created_at DESC 
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  },

  // Update user
  update: async (id, userData) => {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    ['email', 'fullName', 'role', 'status'].forEach((key) => {
      if (userData[key] !== undefined) {
        const dbKey = key === 'fullName' ? 'full_name' : key;
        fields.push(`${dbKey} = $${paramIndex}`);
        values.push(userData[key]);
        paramIndex++;
      }
    });

    if (fields.length === 0) return null;

    values.push(id);
    const sql = `UPDATE users SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = $${paramIndex} 
                 RETURNING id, username, email, full_name, role, status, created_at`;

    const result = await query(sql, values);
    return result.rows[0];
  },
};

export default User;
