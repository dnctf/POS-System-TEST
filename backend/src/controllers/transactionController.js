import { asyncHandler } from '../middleware/errorHandler.js';
import Transaction from '../models/Transaction.js';
import { StockAdjustment } from '../models/Stock.js';

export const createTransaction = asyncHandler(async (req, res) => {
  const {
    customerId,
    tableId,
    items,
    discountTotal = 0,
    taxAmount = 0,
    paymentMethod,
    notes,
  } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Transaksi harus memiliki minimal 1 item',
    });
  }

  if (!paymentMethod) {
    return res.status(400).json({
      success: false,
      message: 'Metode pembayaran harus dipilih',
    });
  }

  // Calculate subtotal
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const totalAmount = subtotal - discountTotal + taxAmount;

  // Create transaction
  const transaction = await Transaction.create({
    customerId: customerId || null,
    tableId: tableId || null,
    cashierId: req.user.userId,
    subtotal,
    discountTotal,
    taxAmount,
    totalAmount,
    paymentMethod,
    notes,
  });

  // Add items to transaction
  const transactionItems = await Transaction.addItems(transaction.id, items);

  // Create stock adjustments
  for (const item of items) {
    await StockAdjustment.create({
      productId: item.productId,
      variantId: item.variantId || null,
      adjustmentType: 'sale',
      quantityChange: -item.quantity,
      referenceNumber: transaction.transaction_number,
      reason: `Penjualan - ${transaction.transaction_number}`,
      adjustedBy: req.user.userId,
    });
  }

  // Update customer total purchase
  if (customerId) {
    const Customer = (await import('../models/Customer.js')).default;
    await Customer.updateTotalPurchase(customerId, totalAmount);
  }

  res.status(201).json({
    success: true,
    message: 'Transaksi berhasil dibuat',
    data: {
      ...transaction,
      items: transactionItems,
    },
  });
});

export const getTransactionById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const transaction = await Transaction.getById(id);

  if (!transaction) {
    return res.status(404).json({
      success: false,
      message: 'Transaksi tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: transaction,
  });
});

export const getTransactions = asyncHandler(async (req, res) => {
  const { startDate, endDate, paymentMethod } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({
      success: false,
      message: 'Tanggal mulai dan tanggal akhir harus diisi',
    });
  }

  const transactions = await Transaction.getByDateRange(
    startDate,
    endDate,
    paymentMethod
  );

  res.json({
    success: true,
    count: transactions.length,
    data: transactions,
  });
});

export default { createTransaction, getTransactionById, getTransactions };
