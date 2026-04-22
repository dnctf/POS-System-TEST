import { asyncHandler } from '../middleware/errorHandler.js';
import Transaction from '../models/Transaction.js';

export const getDailySummary = asyncHandler(async (req, res) => {
  const { date } = req.query;

  if (!date) {
    return res.status(400).json({
      success: false,
      message: 'Tanggal harus diisi',
    });
  }

  const summary = await Transaction.getDailySummary(date);

  if (!summary) {
    return res.status(404).json({
      success: false,
      message: 'Ringkasan tidak ditemukan',
    });
  }

  res.json({
    success: true,
    data: summary,
  });
});

export const getMonthlySummary = asyncHandler(async (req, res) => {
  const { year, month } = req.query;

  if (!year || !month) {
    return res.status(400).json({
      success: false,
      message: 'Tahun dan bulan harus diisi',
    });
  }

  // This would require additional query logic
  // For now, returning a placeholder structure

  res.json({
    success: true,
    message: 'Monthly summary akan diimplementasikan',
  });
});

export const getProfitLossReport = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({
      success: false,
      message: 'Tanggal mulai dan tanggal akhir harus diisi',
    });
  }

  // This would require complex queries across multiple tables
  // For now, returning a placeholder structure

  res.json({
    success: true,
    message: 'P&L report akan diimplementasikan',
  });
});

export default { getDailySummary, getMonthlySummary, getProfitLossReport };
