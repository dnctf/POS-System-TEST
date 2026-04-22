import { query } from '../config/database.js';

export const StockAdjustment = {
  // Create stock adjustment
  create: async (adjustmentData) => {
    const {
      productId,
      variantId,
      adjustmentType,
      quantityChange,
      referenceNumber,
      reason,
      adjustedBy,
    } = adjustmentData;

    const result = await query(
      `INSERT INTO stock_adjustments 
        (product_id, variant_id, adjustment_type, quantity_change, reference_number, reason, adjusted_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [productId, variantId, adjustmentType, quantityChange, referenceNumber, reason, adjustedBy]
    );

    // Update product stock
    if (variantId) {
      await query(
        'UPDATE product_variants SET stock_quantity = stock_quantity + $1 WHERE id = $2',
        [quantityChange, variantId]
      );
    } else {
      await query(
        'UPDATE products SET stock_quantity = stock_quantity + $1 WHERE id = $2',
        [quantityChange, productId]
      );
    }

    return result.rows[0];
  },

  // Get adjustment history
  getHistory: async (productId, limit = 50) => {
    const result = await query(
      `SELECT sa.*, u.full_name as adjusted_by_name
       FROM stock_adjustments sa
       JOIN users u ON sa.adjusted_by = u.id
       WHERE sa.product_id = $1
       ORDER BY sa.created_at DESC
       LIMIT $2`,
      [productId, limit]
    );
    return result.rows;
  },

  // Get recent adjustments
  getRecent: async (days = 7) => {
    const result = await query(
      `SELECT sa.*, p.name as product_name, u.full_name as adjusted_by_name
       FROM stock_adjustments sa
       JOIN products p ON sa.product_id = p.id
       JOIN users u ON sa.adjusted_by = u.id
       WHERE sa.created_at >= NOW() - INTERVAL '${days} days'
       ORDER BY sa.created_at DESC`,
      []
    );
    return result.rows;
  },
};

export const PurchaseOrder = {
  // Create purchase order
  create: async (poData) => {
    const {
      poNumber,
      supplierName,
      orderDate,
      expectedDeliveryDate,
      totalAmount,
    } = poData;

    const result = await query(
      `INSERT INTO purchase_orders 
        (po_number, supplier_name, order_date, expected_delivery_date, total_amount)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [poNumber, supplierName, orderDate, expectedDeliveryDate, totalAmount]
    );

    return result.rows[0];
  },

  // Get all purchase orders
  getAll: async (page = 1, limit = 10, status = null) => {
    let sql = 'SELECT * FROM purchase_orders';
    let params = [];
    let paramIndex = 1;

    if (status) {
      sql += ` WHERE status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    sql += ` ORDER BY order_date DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, (page - 1) * limit);

    const result = await query(sql, params);
    return result.rows;
  },

  // Get PO by ID with items
  getById: async (id) => {
    const poResult = await query(
      'SELECT * FROM purchase_orders WHERE id = $1',
      [id]
    );

    if (poResult.rows.length === 0) return null;

    const itemsResult = await query(
      `SELECT poi.*, p.name as product_name
       FROM po_items poi
       JOIN products p ON poi.product_id = p.id
       WHERE poi.po_id = $1`,
      [id]
    );

    return {
      ...poResult.rows[0],
      items: itemsResult.rows,
    };
  },

  // Update PO status
  updateStatus: async (id, status, actualDeliveryDate = null) => {
    let sql = 'UPDATE purchase_orders SET status = $1';
    let params = [status];

    if (actualDeliveryDate) {
      sql += ', actual_delivery_date = $2';
      params.push(actualDeliveryDate);
    }

    sql += ` WHERE id = $${params.length + 1} RETURNING *`;
    params.push(id);

    const result = await query(sql, params);
    return result.rows[0];
  },
};

export default { StockAdjustment, PurchaseOrder };
