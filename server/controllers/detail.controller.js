const User = require('../models/user');

exports.user = async (req, res) => {
    // console.log("I ran!");
    try {
      const username  = req.query.username;
      let existingUser = await User.findOne({"username":username});
      console.log(req.body);
      if (existingUser) {
        res.status(201).json({ message: 'User logged In', success: true, userData:existingUser });
      }
    } catch (err) {
      console.log(err);
      res.status(500).json({ error: err });
    }
  };