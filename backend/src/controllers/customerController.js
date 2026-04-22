import { asyncHandler } from '../middleware/errorHandler.js';
import Customer from '../models/Customer.js';

export const getAllCustomers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const customers = await Customer.getAll(page, limit);

  res.json({
    success: true,
    data: customers,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
    },
  });
});

export const getCustomerById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const customer = await Customer.getById(id);

  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Pelanggan tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: customer,
  });
});

export const getCustomerByCode = asyncHandler(async (req, res) => {
  const { code } = req.params;
  const customer = await Customer.getByCode(code);

  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Pelanggan tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: customer,
  });
});

export const createCustomer = asyncHandler(async (req, res) => {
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
  } = req.body;

  if (!code || !name) {
    return res.status(400).json({
      success: false,
      message: 'Kode dan nama pelanggan harus diisi',
    });
  }

  const existingCustomer = await Customer.getByCode(code);
  if (existingCustomer) {
    return res.status(400).json({
      success: false,
      message: 'Kode pelanggan sudah digunakan',
    });
  }

  const customer = await Customer.create({
    code,
    name,
    email,
    phone,
    address,
    city,
    province,
    postalCode,
    customerType: customerType || 'retail',
    creditLimit: parseFloat(creditLimit) || 0,
  });

  res.status(201).json({
    success: true,
    message: 'Pelanggan berhasil dibuat',
    data: customer,
  });
});

export const updateCustomer = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const customer = await Customer.update(id, updates);

  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Pelanggan tidak ditemukan',
    });
  }

  res.json({
    success: true,
    message: 'Pelanggan berhasil diupdate',
    data: customer,
  });
});

export const getCustomerTransactions = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { limit = 10 } = req.query;

  const customer = await Customer.getById(id);
  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Pelanggan tidak ditemukan',
    });
  }

  const transactions = await Customer.getTransactionHistory(id, limit);

  res.json({
    success: true,
    data: transactions,
  });
});

export default {
  getAllCustomers,
  getCustomerById,
  getCustomerByCode,
  createCustomer,
  updateCustomer,
  getCustomerTransactions,
};
