import { query } from '../config/database.js';

export const Discount = {
  // Get all active discounts
  getAll: async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    const result = await query(
      `SELECT * FROM discounts 
       WHERE status = 'active' 
       AND (end_date IS NULL OR end_date >= CURRENT_DATE)
       ORDER BY created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  },

  // Get applicable discounts for specific criteria
  getApplicable: async (customerId = null, categoryId = null, productId = null, purchaseAmount = 0) => {
    let conditions = ["status = 'active'"];
    let params = [];
    let paramIndex = 1;

    // Date check
    conditions.push(`(end_date IS NULL OR end_date >= CURRENT_DATE)`);
    conditions.push(`(start_date IS NULL OR start_date <= CURRENT_DATE)`);

    // Minimum purchase check
    if (purchaseAmount > 0) {
      conditions.push(`(min_purchase_amount IS NULL OR min_purchase_amount <= $${paramIndex})`);
      params.push(purchaseAmount);
      paramIndex++;
    }

    // Customer-specific discount
    if (customerId) {
      conditions.push(`(customer_id = $${paramIndex} OR customer_id IS NULL)`);
      params.push(customerId);
      paramIndex++;
    }

    // Category discount
    if (categoryId) {
      conditions.push(`(category_id = $${paramIndex} OR category_id IS NULL)`);
      params.push(categoryId);
      paramIndex++;
    }

    // Product discount
    if (productId) {
      conditions.push(`(product_id = $${paramIndex} OR product_id IS NULL)`);
      params.push(productId);
      paramIndex++;
    }

    const sql = `SELECT * FROM discounts WHERE ${conditions.join(' AND ')}`;
    const result = await query(sql, params);
    return result.rows;
  },

  // Create discount
  create: async (discountData) => {
    const {
      name,
      type,
      value,
      minPurchaseAmount,
      categoryId,
      productId,
      customerId,
      startDate,
      endDate,
      maxUsage,
    } = discountData;

    const result = await query(
      `INSERT INTO discounts 
        (name, type, value, min_purchase_amount, category_id, product_id, customer_id, start_date, end_date, max_usage)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [name, type, value, minPurchaseAmount, categoryId, productId, customerId, startDate, endDate, maxUsage]
    );

    return result.rows[0];
  },

  // Increment usage count
  incrementUsage: async (discountId) => {
    const result = await query(
      'UPDATE discounts SET usage_count = usage_count + 1 WHERE id = $1 RETURNING *',
      [discountId]
    );
    return result.rows[0];
  },

  // Calculate discount amount
  calculateDiscount: (discount, amount) => {
    if (!discount) return 0;

    if (discount.type === 'percentage') {
      return (amount * discount.value) / 100;
    } else if (discount.type === 'fixed_amount') {
      return Math.min(discount.value, amount);
    }

    return 0;
  },
};

export const Table = {
  // Get all tables
  getAll: async () => {
    const result = await query('SELECT * FROM tables ORDER BY table_number ASC');
    return result.rows;
  },

  // Get table by ID
  getById: async (id) => {
    const result = await query('SELECT * FROM tables WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  // Update table status
  updateStatus: async (id, status) => {
    const result = await query(
      'UPDATE tables SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0];
  },

  // Get available tables
  getAvailable: async () => {
    const result = await query(
      "SELECT * FROM tables WHERE status = 'available' ORDER BY table_number ASC"
    );
    return result.rows;
  },

  // Create table
  create: async (tableData) => {
    const { tableNumber, capacity, location } = tableData;

    const result = await query(
      `INSERT INTO tables (table_number, capacity, location)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [tableNumber, capacity, location]
    );

    return result.rows[0];
  },
};

export default { Discount, Table };
