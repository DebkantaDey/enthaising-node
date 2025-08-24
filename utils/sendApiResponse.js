class sendApiResponse {
    static success(res, data, message = '') {
        return res.status(200).json({
            status: 'success',
            message,
            data
        });
    }

    static created(res, message = '') {
        return res.status(201).json({
            status: 'success',
            message
        });
    }

    static Unauthorized(res, data, message = '') {
        return res.status(401).json({
            status: 'Unauthorized',
            message,
            data
        });
    }
    static error(res, error, message ='') {
        console.error(error); // Log the error for debugging
        return res.status(400).json({
            status: 'error',
            message,
            error: error.message
        });
    }

    static validationError(res, errors) {
        return res.status(400).json({
            status: 'error',
            message: 'Validation failed',
            errors
        });
    }
    
    static replaceNullWithEmptyString = (user) => {
        const userWithEmptyStrings = {};
        for (const [key, value] of Object.entries(user)) {
            userWithEmptyStrings[key] = value !== null ? value : '';
        }
        return userWithEmptyStrings;
    };
}

module.exports = sendApiResponse;
