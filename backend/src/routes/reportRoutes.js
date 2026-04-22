import express from 'express';
import reportController from '../controllers/reportController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

// Report routes
router.get('/daily-summary', reportController.getDailySummary);
router.get('/monthly-summary', reportController.getMonthlySummary);
router.get('/profit-loss', reportController.getProfitLossReport);

export default router;
