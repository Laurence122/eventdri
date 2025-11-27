module.exports = {
    validateCertificateRequest: (data) => {
        const errors = {};
        if (!data.citizenId) {
            errors.citizenId = "Citizen ID is required.";
        }
        if (!data.certificateType) {
            errors.certificateType = "Certificate type is required.";
        }
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    validateUserRegistration: (data) => {
        const errors = {};
        if (!data.username) {
            errors.username = "Username is required.";
        }
        if (!data.password) {
            errors.password = "Password is required.";
        }
        if (data.password && data.password.length < 6) {
            errors.password = "Password must be at least 6 characters long.";
        }
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    validateUserLogin: (data) => {
        const errors = {};
        if (!data.username) {
            errors.username = "Username is required.";
        }
        if (!data.password) {
            errors.password = "Password is required.";
        }
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};