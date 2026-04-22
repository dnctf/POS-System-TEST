import { query } from '../config/database.js';

export const Customer = {
  // Get all customers
  getAll: async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const result = await query(
      'SELECT * FROM customers WHERE status = $1 ORDER BY name ASC LIMIT $2 OFFSET $3',
      ['active', limit, offset]
    );
    return result.rows;
  },

  // Get customer by ID
  getById: async (id) => {
    const result = await query(
      'SELECT * FROM customers WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  // Get customer by code
  getByCode: async (code) => {
    const result = await query(
      'SELECT * FROM customers WHERE code = $1',
      [code]
    );
    return result.rows[0] || null;
  },

  // Create customer
  create: async (customerData) => {
    const {
      code,
      name,
      email,
      phone,
      address,
      city,
      province,
      postalCode,
      customerType,
      creditLimit,
    } = customerData;

    const result = await query(
      `INSERT INTO customers 
        (code, name, email, phone, address, city, province, postal_code, customer_type, credit_limit)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [code, name, email, phone, address, city, province, postalCode, customerType, creditLimit]
    );

    return result.rows[0];
  },

  // Update customer
  update: async (id, customerData) => {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    Object.keys(customerData).forEach((key) => {
      if (customerData[key] !== undefined) {
        let dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        fields.push(`${dbKey} = $${paramIndex}`);
        values.push(customerData[key]);
        paramIndex++;
      }
    });

    values.push(id);
    const sql = `UPDATE customers SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = $${paramIndex} RETURNING *`;

    const result = await query(sql, values);
    return result.rows[0];
  },

  // Get customer transaction history
  getTransactionHistory: async (customerId, limit = 10) => {
    const result = await query(
      `SELECT t.*, u.full_name as cashier_name 
       FROM transactions t
       JOIN users u ON t.cashier_id = u.id
       WHERE t.customer_id = $1
       ORDER BY t.transaction_date DESC
       LIMIT $2`,
      [customerId, limit]
    );
    return result.rows;
  },

  // Update total purchase amount
  updateTotalPurchase: async (customerId, amount) => {
    const result = await query(
      'UPDATE customers SET total_purchase = total_purchase + $1 WHERE id = $2 RETURNING *',
      [amount, customerId]
    );
    return result.rows[0];
  },
};

export default Customer;
