import express from 'express';
import customerController from '../controllers/customerController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

// Customer routes
router.get('/', customerController.getAllCustomers);
router.post('/', customerController.createCustomer);
router.get('/:id', customerController.getCustomerById);
router.get('/code/:code', customerController.getCustomerByCode);
router.put('/:id', customerController.updateCustomer);
router.get('/:id/transactions', customerController.getCustomerTransactions);

export default router;
