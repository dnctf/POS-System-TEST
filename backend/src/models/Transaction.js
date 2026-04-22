import { query } from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

export const Transaction = {
  // Create transaction
  create: async (transactionData) => {
    const {
      customerId,
      tableId,
      cashierId,
      subtotal,
      discountTotal,
      taxAmount,
      totalAmount,
      paymentMethod,
      notes,
    } = transactionData;

    const transactionNumber = `TRX-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const result = await query(
      `INSERT INTO transactions 
        (transaction_number, customer_id, table_id, cashier_id, subtotal, discount_total, 
         tax_amount, total_amount, payment_method, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        transactionNumber,
        customerId,
        tableId,
        cashierId,
        subtotal,
        discountTotal,
        taxAmount,
        totalAmount,
        paymentMethod,
        notes,
      ]
    );

    return result.rows[0];
  },

  // Add transaction items
  addItems: async (transactionId, items) => {
    const values = [];
    let paramIndex = 1;
    let sql = 'INSERT INTO transaction_items (transaction_id, product_id, variant_id, quantity, unit_price, discount_per_item, subtotal) VALUES ';

    items.forEach((item, index) => {
      if (index > 0) sql += ', ';
      sql += `($${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++}, $${paramIndex++})`;
      values.push(
        transactionId,
        item.productId,
        item.variantId || null,
        item.quantity,
        item.unitPrice,
        item.discountPerItem || 0,
        item.subtotal
      );
    });

    sql += ' RETURNING *';
    const result = await query(sql, values);
    return result.rows;
  },

  // Get transaction by ID
  getById: async (id) => {
    const transactionResult = await query(
      `SELECT t.*, u.full_name as cashier_name, c.name as customer_name
       FROM transactions t
       LEFT JOIN users u ON t.cashier_id = u.id
       LEFT JOIN customers c ON t.customer_id = c.id
       WHERE t.id = $1`,
      [id]
    );

    if (transactionResult.rows.length === 0) return null;

    const itemsResult = await query(
      `SELECT ti.*, p.name as product_name, p.sku
       FROM transaction_items ti
       JOIN products p ON ti.product_id = p.id
       WHERE ti.transaction_id = $1`,
      [id]
    );

    return {
      ...transactionResult.rows[0],
      items: itemsResult.rows,
    };
  },

  // Get transactions for date range
  getByDateRange: async (startDate, endDate, paymentMethod = null) => {
    let sql = `SELECT * FROM transactions 
               WHERE transaction_date >= $1 AND transaction_date <= $2`;
    let params = [startDate, endDate];

    if (paymentMethod) {
      sql += ` AND payment_method = $3`;
      params.push(paymentMethod);
    }

    sql += ' ORDER BY transaction_date DESC';
    const result = await query(sql, params);
    return result.rows;
  },

  // Get daily summary
  getDailySummary: async (date) => {
    const result = await query(
      'SELECT * FROM daily_sales_summary WHERE summary_date = $1',
      [date]
    );
    return result.rows[0] || null;
  },

  // Update daily summary
  updateDailySummary: async (date, summary) => {
    const result = await query(
      `INSERT INTO daily_sales_summary 
        (summary_date, total_transactions, total_sales, total_discount, total_tax, total_cost, total_profit, payment_summary)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (summary_date) DO UPDATE SET
        total_transactions = $2,
        total_sales = $3,
        total_discount = $4,
        total_tax = $5,
        total_cost = $6,
        total_profit = $7,
        payment_summary = $8
       RETURNING *`,
      [
        date,
        summary.totalTransactions,
        summary.totalSales,
        summary.totalDiscount,
        summary.totalTax,
        summary.totalCost,
        summary.totalProfit,
        JSON.stringify(summary.paymentSummary),
      ]
    );
    return result.rows[0];
  },
};

export default Transaction;
