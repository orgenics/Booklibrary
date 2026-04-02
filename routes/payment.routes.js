const express = require('express');
const router = express.Router();
const { processPayment, getMyPayments, getAllPayments } = require('../controller/payment.controller');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.post('/', isAuthenticated, processPayment);
router.get('/me', isAuthenticated, getMyPayments);
router.get('/all', isAuthenticated, isAdmin, getAllPayments);

module.exports = router;
