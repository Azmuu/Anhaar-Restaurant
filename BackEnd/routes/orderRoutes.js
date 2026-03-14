const express = require('express');
const { createOrder, getOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();
router.post('/', auth, createOrder);
router.get('/', auth, getOrders);
router.get('/:id', auth, getOrderById);
router.patch('/:id/status', auth, requireRole('admin', 'staff'), updateOrderStatus);
module.exports = router;
