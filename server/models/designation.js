const mongoose = require('mongoose');
const { Schema } = mongoose;

const DesignationSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  level: {
    type: Number, // e.g., Junior = 1, Mid = 2, Senior = 3, etc.
  },
  department: {
    type: String, // optional if your org is department-based
    trim: true
  },
  baseSalary: {
    type: Number,
    required: true
  },
  bonusPercentage: {
    type: Number,
    default: 0 // Optional: bonus as percentage of base
  },
  perks: {
    type: [String], // e.g., ['Health Insurance', 'Remote Work', 'Stock Options']
    default: []
  },
  description: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Designation', DesignationSchema);
