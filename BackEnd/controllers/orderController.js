const Order = require('../models/Order');
const Table = require('../models/Table');
const crypto = require('crypto');

const generateOrderId = () => crypto.randomBytes(5).toString('hex').toUpperCase();

exports.createOrder = async (req, res) => {
  try {
    const { items, tableId, customerId } = req.body;
    if (!items?.length) return res.status(400).json({ message: 'Items are required.' });
    let subtotal = 0;
    const orderItems = items.map((i) => {
      const total = i.price * (i.quantity || 1);
      subtotal += total;
      return { menuItem: i.menuItemId || i.menuItem, name: i.name, price: i.price, quantity: i.quantity || 1 };
    });
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    const order = await Order.create({
      orderId: generateOrderId(),
      tableId: tableId || null,
      items: orderItems,
      subtotal,
      tax,
      total,
      customer: customerId || (req.user?.role === 'customer' ? req.user._id : null),
      servedBy: req.user?.role !== 'customer' ? req.user?._id : null,
    });
    if (tableId) await Table.findByIdAndUpdate(tableId, { status: 'occupied', currentOrder: order._id });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const { status, tableId } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (tableId) filter.tableId = tableId;
    const orders = await Order.find(filter).populate('tableId', 'number').sort('-createdAt');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('tableId', 'number').populate('items.menuItem');
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentMethod } = req.body;
    const update = {};
    if (status) update.status = status;
    if (paymentMethod) update.paymentMethod = paymentMethod;
    if (status === 'paid') update.paidAt = new Date();
    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (status === 'paid' && order.tableId) {
      await Table.findByIdAndUpdate(order.tableId, { status: 'available', currentOrder: null });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
