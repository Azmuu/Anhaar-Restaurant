const express = require('express');
const { getTables, getTableById, createTable, updateTable } = require('../controllers/tableController');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();
router.get('/', auth, getTables);
router.get('/:id', auth, getTableById);
router.post('/', auth, requireRole('admin'), createTable);
router.put('/:id', auth, requireRole('admin', 'staff'), updateTable);
module.exports = router;
