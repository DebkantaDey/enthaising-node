const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const miscSchema = Joi.object({
    branch: Joi.required().messages({
        'any.required': 'Branch is required',
        'string.empty': 'Branch cannot be empty'
    }),

    remarks: Joi.required().messages({
        'any.required': 'Remarks are required',
    }),
    entityId: Joi.optional(),
    totalMiscCount:Joi.optional()
});

function validateMisc(res, data) {
    const { error } = miscSchema.validate(data);

    if (error) {
        const errorMessages = [];
        error.details.forEach(detail => {
            errorMessages.push(detail.message);
        });
        sendResponse.validationError(res, errorMessages);
        return false; // Indicate that validation failed
    }

    return true; // Indicate that validation passed
}

module.exports = {
    validateMisc,
};
