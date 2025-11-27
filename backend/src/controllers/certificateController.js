const db = require('../config/database');

// Request a certificate
exports.requestCertificate = async (req, res) => {
    const { citizenId, certificateType } = req.body;
    try {
        const result = await db.query('INSERT INTO certificate_requests (citizen_id, certificate_type, status) VALUES (?, ?, ?)', [citizenId, certificateType, 'Pending']);
        res.status(201).json({ message: 'Certificate request submitted successfully', requestId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error requesting certificate', error });
    }
};

// Get all certificate requests for staff
exports.getAllRequests = async (req, res) => {
    try {
        const requests = await db.query('SELECT * FROM certificate_requests');
        res.status(200).json(requests);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching requests', error });
    }
};

// Approve a certificate request
exports.approveRequest = async (req, res) => {
    const { requestId } = req.params;
    try {
        await db.query('UPDATE certificate_requests SET status = ? WHERE id = ?', ['Approved', requestId]);
        res.status(200).json({ message: 'Certificate request approved' });
    } catch (error) {
        res.status(500).json({ message: 'Error approving request', error });
    }
};

// Decline a certificate request
exports.declineRequest = async (req, res) => {
    const { requestId } = req.params;
    try {
        await db.query('UPDATE certificate_requests SET status = ? WHERE id = ?', ['Declined', requestId]);
        res.status(200).json({ message: 'Certificate request declined' });
    } catch (error) {
        res.status(500).json({ message: 'Error declining request', error });
    }
};

// Get certificate request by ID for citizens
exports.getRequestById = async (req, res) => {
    const { requestId } = req.params;
    try {
        const request = await db.query('SELECT * FROM certificate_requests WHERE id = ?', [requestId]);
        if (request.length > 0) {
            res.status(200).json(request[0]);
        } else {
            res.status(404).json({ message: 'Request not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching request', error });
    }
};