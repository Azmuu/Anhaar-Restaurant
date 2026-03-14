const MenuItem = require('../models/MenuItem');
const Category = require('../models/Category');

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort('order');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMenuItems = async (req, res) => {
  try {
    const { category, search, dietary } = req.query;
    const filter = { available: true };
    if (category) filter.category = category;
    if (dietary) filter.dietary = dietary;
    if (search?.trim()) {
      filter.$text = { $search: search.trim() };
    }
    const query = MenuItem.find(filter).populate('category', 'name slug');
    const items = await query.lean();
    res.json(items);
  } catch (err) {
    if (err.name === 'MongoError' && err.code === 17007) {
      const filter = { available: true };
      if (req.query.category) filter.category = req.query.category;
      if (req.query.dietary) filter.dietary = req.query.dietary;
      const items = await MenuItem.find(filter).populate('category', 'name slug').lean();
      return res.json(items);
    }
    res.status(500).json({ message: err.message });
  }
};

exports.getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id).populate('category', 'name slug');
    if (!item) return res.status(404).json({ message: 'Item not found.' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Item not found.' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found.' });
    res.json({ message: 'Deleted.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json(cat);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
