const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const EmployeeSchema = new mongoose.Schema({
 name:{
    type: String,
    required: true,
 },
 phone: {
    type: Number,
    required:true,
    unique:true,
  },

  email: {
    type: String,
    unique: true,
    sparse: true
  },

  password: {
    type: String,
    required: [true, "Please enter a password"],
    minlength: [6, "Password should have atleast 6 characters"],
    select: false
  },
  post: {
    type: Schema.Types.ObjectId,
    ref: 'Designation'
  },
  bonus:{
    type: Number,
    default: 0,
  },
  referralCode:{
    type: String,
    unique:true,
    required:true
  },
  referredCount:{
    type: Number,
    default: 0,
  }
},{ timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);