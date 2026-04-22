import { query } from '../config/database.js';

export const Product = {
  // Get all products
  getAll: async (page = 1, limit = 10, filters = {}) => {
    let sql = 'SELECT * FROM products WHERE status = $1';
    let params = ['active'];
    let paramIndex = 2;

    if (filters.categoryId) {
      sql += ` AND category_id = $${paramIndex}`;
      params.push(filters.categoryId);
      paramIndex++;
    }

    if (filters.search) {
      sql += ` AND (name ILIKE $${paramIndex} OR sku ILIKE $${paramIndex})`;
      params.push(`%${filters.search}%`);
      paramIndex++;
    }

    sql += ' ORDER BY name ASC LIMIT $' + paramIndex + ' OFFSET $' + (paramIndex + 1);
    params.push(limit, (page - 1) * limit);

    const result = await query(sql, params);
    return result.rows;
  },

  // Get product by ID with variants
  getById: async (id) => {
    const productResult = await query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );
    
    if (productResult.rows.length === 0) return null;

    const variantsResult = await query(
      'SELECT * FROM product_variants WHERE product_id = $1',
      [id]
    );

    return {
      ...productResult.rows[0],
      variants: variantsResult.rows,
    };
  },

  // Get product by SKU
  getBySku: async (sku) => {
    const result = await query(
      'SELECT * FROM products WHERE sku = $1',
      [sku]
    );
    return result.rows[0] || null;
  },

  // Create product
  create: async (productData) => {
    const {
      sku,
      name,
      description,
      categoryId,
      purchasePrice,
      sellingPrice,
      unit,
      minimumStock,
      hasVariants,
      imageUrl,
    } = productData;

    const marginPercentage =
      ((sellingPrice - purchasePrice) / purchasePrice) * 100;

    const result = await query(
      `INSERT INTO products 
        (sku, name, description, category_id, purchase_price, selling_price, 
         margin_percentage, unit, minimum_stock, has_variants, image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        sku,
        name,
        description,
        categoryId,
        purchasePrice,
        sellingPrice,
        marginPercentage,
        unit,
        minimumStock,
        hasVariants,
        imageUrl,
      ]
    );

    return result.rows[0];
  },

  // Update product
  update: async (id, productData) => {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    Object.keys(productData).forEach((key) => {
      if (productData[key] !== undefined) {
        let dbKey = key;
        // Convert camelCase to snake_case
        dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
        fields.push(`${dbKey} = $${paramIndex}`);
        values.push(productData[key]);
        paramIndex++;
      }
    });

    values.push(id);
    const sql = `UPDATE products SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP 
                 WHERE id = $${paramIndex} RETURNING *`;

    const result = await query(sql, values);
    return result.rows[0];
  },

  // Delete product
  delete: async (id) => {
    const result = await query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  },

  // Get low stock products
  getLowStock: async () => {
    const result = await query(
      'SELECT * FROM products WHERE stock_quantity <= minimum_stock AND status = $1',
      ['active']
    );
    return result.rows;
  },
};

export const ProductVariant = {
  // Get variants for product
  getByProductId: async (productId) => {
    const result = await query(
      'SELECT * FROM product_variants WHERE product_id = $1 ORDER BY variant_name',
      [productId]
    );
    return result.rows;
  },

  // Create variant
  create: async (variantData) => {
    const {
      productId,
      variantName,
      variantValue,
      variantSku,
      purchasePrice,
      sellingPrice,
    } = variantData;

    const result = await query(
      `INSERT INTO product_variants 
        (product_id, variant_name, variant_value, variant_sku, purchase_price, selling_price)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [productId, variantName, variantValue, variantSku, purchasePrice, sellingPrice]
    );

    return result.rows[0];
  },

  // Update variant stock
  updateStock: async (variantId, quantity) => {
    const result = await query(
      'UPDATE product_variants SET stock_quantity = stock_quantity + $1 WHERE id = $2 RETURNING *',
      [quantity, variantId]
    );
    return result.rows[0];
  },
};

export default { Product, ProductVariant };
