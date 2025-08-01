const User = require('../models/user');

exports.login = async (req, res) => {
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

  exports.general = async (req,res) => {
    try {
    
      let userCount = await User.countDocuments();
      res.status(200).json({message:"data retrieved",success:true, data:userCount})
    } catch (error) {
      console.log(err);
      res.status(500).json({ error: err, success:false});
    }
  }
  exports.userList = async (req,res) => {
    try {
     console.log("Boom baby!!");
     
      let userData = await User.find();
      res.status(200).json({message:"data retrieved",success:true, data:userData})
    } catch (error) {
      console.log(err);
      res.status(500).json({ error: err, success:false});
    }
  }