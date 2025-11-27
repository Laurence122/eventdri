const express = require('express');
const router = express.Router();
const certificateController = require('../controllers/certificateController');
const authMiddleware = require('../middlewares/auth');

// Route for citizens to request a certificate
router.post('/request', authMiddleware.authenticate, certificateController.requestCertificate);

// Route for staff to get all certificate requests
router.get('/', authMiddleware.authenticate, authMiddleware.authorize('staff'), certificateController.getAllRequests);

// Route for staff to approve a certificate request
router.post('/approve/:id', authMiddleware.authenticate, authMiddleware.authorize('staff'), certificateController.approveRequest);

// Route for staff to decline a certificate request
router.post('/decline/:id', authMiddleware.authenticate, authMiddleware.authorize('staff'), certificateController.declineRequest);

// Route for generating PDF for a certificate
router.get('/pdf/:id', authMiddleware.authenticate, certificateController.generatePDF);

module.exports = router;