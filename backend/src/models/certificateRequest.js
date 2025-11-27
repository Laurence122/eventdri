const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class CertificateRequest extends Model {}

CertificateRequest.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    citizenId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    certificateType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('pending', 'approved', 'declined'),
        defaultValue: 'pending',
    },
    requestDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    approvalDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    declineReason: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    sequelize,
    modelName: 'CertificateRequest',
    tableName: 'certificate_requests',
    timestamps: false,
});

module.exports = CertificateRequest;