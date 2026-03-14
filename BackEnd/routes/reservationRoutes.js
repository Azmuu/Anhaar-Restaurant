const express = require('express');
const { getReservations, createReservation, updateReservation } = require('../controllers/reservationController');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();
router.get('/', auth, getReservations);
router.post('/', createReservation);
router.patch('/:id', auth, requireRole('admin', 'staff'), updateReservation);
module.exports = router;
