const express = require('express');
const router = express.Router();
const DetailController = require('../controllers/detail.controller');

router.get('/user', DetailController.user);

module.exports = router;