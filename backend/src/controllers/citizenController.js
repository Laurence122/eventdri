const db = require('../config/database');

// Request a certificate
exports.requestCertificate = async (req, res) => {
    const { userId, certificateType } = req.body;
    try {
        const result = await db.query('INSERT INTO certificate_requests (user_id, certificate_type, status) VALUES (?, ?, ?)', [userId, certificateType, 'pending']);
        res.status(201).json({ message: 'Certificate request submitted successfully', requestId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting request', error });
    }
};

// Get all certificate requests for a citizen
exports.getCitizenRequests = async (req, res) => {
    const userId = req.params.userId;
    try {
        const requests = await db.query('SELECT * FROM certificate_requests WHERE user_id = ?', [userId]);
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching requests', error });
    }
};

// Get details of a specific certificate request
exports.getRequestDetails = async (req, res) => {
    const requestId = req.params.requestId;
    try {
        const request = await db.query('SELECT * FROM certificate_requests WHERE id = ?', [requestId]);
        if (request.length > 0) {
            res.status(200).json(request[0]);
        } else {
            res.status(404).json({ message: 'Request not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching request details', error });
    }
};