// controllers/auth.controller.js
const User = require('../models/user');

exports.signup = async (req, res) => {
  try {
    const { username, email, phone, password, referralCode } = req.body;
    console.log("Received signup data:", req.body);

    const random7Digit = Math.floor(1000000 + Math.random() * 9000000);
    const newReferralCode = `US${random7Digit}`;

    // If no referral code provided or it's empty string
    if (!referralCode || referralCode.trim() === '') {
      const newUser = new User({
        username,
        email,
        phone,
        password,
        referralCode: newReferralCode,
      });
      await newUser.save();
    } else {
      // Check if referral code is valid

      if (referralCode.slice(0,2)=="US") {
        const existingReferredUser = await User.findOne({ referralCode });
      console.log(existingReferredUser);
      if (!existingReferredUser) {
        console.log("I am NULL");
        return res.status(400).json({ error: 'Invalid referral code', success: false });
      }

      // Create user with referral linkage
      const newUser = new User({
        username,
        email,
        phone,
        password,
        referralCode: newReferralCode,
        referredBy: referralCode,
      });
      await newUser.save();

      // Increment referralCount using $inc
      await User.updateOne(
        { referralCode },
        {
          $inc: {
            referralCount: 1,
            'wallet.bonus': 30
          }
        }
      );
      } else {
        
      }
      
    }

    console.log("User saved successfully");
    res.status(201).json({ message: 'User created', success: true });

  } catch (err) {
    console.error('Signup Error:', err);
    res.status(500).json({ error: err.message || err });
  }
};


exports.login = async (req, res) => {

  try {
    const { username, password } = req.body;

    let existingUser = await User.findOne({"username":username}).select('password');

    console.log(existingUser);

    if(!existingUser){
      return res.status(400).json({ error: 'Invalid Credentials', success: false });
    }

    if(existingUser.password != password){
      return res.status(400).json({ error: 'Invalid Credentials', success: false });
    }

    console.log(req.body);
    res.status(201).json({ message: 'User logged In', success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err });
  }
};


exports.register = async (req, res) => {
  try {

  } catch (error) {

  }
}