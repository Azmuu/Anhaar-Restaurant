const Reservation = require('../models/Reservation');

exports.getReservations = async (req, res) => {
  try {
    const { date, status } = req.query;
    const filter = {};
    if (date) filter.date = new Date(date);
    if (status) filter.status = status;
    const reservations = await Reservation.find(filter).populate('table', 'number').sort('date time');
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createReservation = async (req, res) => {
  try {
    const reservation = await Reservation.create(req.body);
    res.status(201).json(reservation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!reservation) return res.status(404).json({ message: 'Reservation not found.' });
    res.json(reservation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
