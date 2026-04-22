import { asyncHandler } from '../middleware/errorHandler.js';
import { Product, ProductVariant } from '../models/Product.js';

export const getAllProducts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, categoryId, search } = req.query;

  const products = await Product.getAll(page, limit, { categoryId, search });

  res.json({
    success: true,
    data: products,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
    },
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.getById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produk tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: product,
  });
});

export const getProductBySku = asyncHandler(async (req, res) => {
  const { sku } = req.params;
  const product = await Product.getBySku(sku);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produk tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: product,
  });
});

export const createProduct = asyncHandler(async (req, res) => {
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
  } = req.body;

  // Validate required fields
  if (!sku || !name || !categoryId || !purchasePrice || !sellingPrice) {
    return res.status(400).json({
      success: false,
      message: 'Kolom wajib harus diisi',
    });
  }

  const existingSku = await Product.getBySku(sku);
  if (existingSku) {
    return res.status(400).json({
      success: false,
      message: 'SKU sudah digunakan',
    });
  }

  const product = await Product.create({
    sku,
    name,
    description,
    categoryId,
    purchasePrice: parseFloat(purchasePrice),
    sellingPrice: parseFloat(sellingPrice),
    unit,
    minimumStock: parseInt(minimumStock) || 10,
    hasVariants: hasVariants || false,
    imageUrl,
  });

  res.status(201).json({
    success: true,
    message: 'Produk berhasil dibuat',
    data: product,
  });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const product = await Product.update(id, updates);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produk tidak ditemukan',
    });
  }

  res.json({
    success: true,
    message: 'Produk berhasil diupdate',
    data: product,
  });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.delete(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produk tidak ditemukan',
    });
  }

  res.json({
    success: true,
    message: 'Produk berhasil dihapus',
    data: product,
  });
});

export const getLowStockProducts = asyncHandler(async (req, res) => {
  const products = await Product.getLowStock();

  res.json({
    success: true,
    message: `${products.length} produk dengan stok rendah`,
    data: products,
  });
});

export const createVariant = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { variantName, variantValue, variantSku, purchasePrice, sellingPrice } = req.body;

  const product = await Product.getById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produk tidak ditemukan',
    });
  }

  const variant = await ProductVariant.create({
    productId,
    variantName,
    variantValue,
    variantSku,
    purchasePrice: parseFloat(purchasePrice),
    sellingPrice: parseFloat(sellingPrice),
  });

  res.status(201).json({
    success: true,
    message: 'Varian berhasil dibuat',
    data: variant,
  });
});

export default {
  getAllProducts,
  getProductById,
  getProductBySku,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
  createVariant,
};
