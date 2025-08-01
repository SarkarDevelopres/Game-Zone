// routes/auth.routes.js
const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');

router.post('/login', AdminController.login);
router.get('/general', AdminController.general);
router.get('/userList', AdminController.userList);

module.exports = router;
