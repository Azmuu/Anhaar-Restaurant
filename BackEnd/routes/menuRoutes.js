const express = require('express');
const {
  getCategories,
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  createCategory,
} = require('../controllers/menuController');
const { auth, requireRole } = require('../middleware/auth');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();
router.get('/categories', getCategories);
router.get('/items', optionalAuth, getMenuItems);
router.get('/items/:id', getMenuItemById);
router.post('/items', auth, requireRole('admin'), createMenuItem);
router.put('/items/:id', auth, requireRole('admin'), updateMenuItem);
router.delete('/items/:id', auth, requireRole('admin'), deleteMenuItem);
router.post('/categories', auth, requireRole('admin'), createCategory);
module.exports = router;
