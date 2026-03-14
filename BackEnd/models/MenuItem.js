const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: null },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  dietary: { type: String, enum: ['veg', 'non-veg', 'vegan'], default: 'veg' },
  code: { type: String, trim: true },
  discountPercent: { type: Number, min: 0, max: 100, default: 0 },
  available: { type: Boolean, default: true },
}, { timestamps: true });

menuItemSchema.index({ name: 'text', description: 'text', code: 'text' });

module.exports = mongoose.model('MenuItem', menuItemSchema);
