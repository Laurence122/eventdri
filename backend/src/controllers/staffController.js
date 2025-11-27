const db = require('../config/database');

// Get all certificate requests for staff
exports.getAllRequests = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM certificate_requests');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving requests', error });
    }
};

// Approve a certificate request
exports.approveRequest = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE certificate_requests SET status = ? WHERE id = ?', ['approved', id]);
        res.status(200).json({ message: 'Request approved' });
    } catch (error) {
        res.status(500).json({ message: 'Error approving request', error });
    }
};

// Decline a certificate request
exports.declineRequest = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE certificate_requests SET status = ? WHERE id = ?', ['declined', id]);
        res.status(200).json({ message: 'Request declined' });
    } catch (error) {
        res.status(500).json({ message: 'Error declining request', error });
    }
};

// Get individual staff dashboard data
exports.getStaffDashboardData = async (req, res) => {
    try {
        const [totalRequests] = await db.query('SELECT COUNT(*) as total FROM certificate_requests');
        const [approvedRequests] = await db.query('SELECT COUNT(*) as total FROM certificate_requests WHERE status = ?', ['approved']);
        const [declinedRequests] = await db.query('SELECT COUNT(*) as total FROM certificate_requests WHERE status = ?', ['declined']);
        
        res.status(200).json({
            totalRequests: totalRequests[0].total,
            approvedRequests: approvedRequests[0].total,
            declinedRequests: declinedRequests[0].total
        });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving dashboard data', error });
    }
};