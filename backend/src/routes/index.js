const express = require('express');
const router = express.Router();
const authRoutes = require('./auth');
const certificateRoutes = require('./certificates');

// Main routes
router.use('/auth', authRoutes);
router.use('/certificates', certificateRoutes);

module.exports = router;