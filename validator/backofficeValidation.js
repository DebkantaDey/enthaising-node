const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const backofficeSchema = Joi.object({
    name: Joi.string().trim().required().messages({
        'any.required': 'Name is required',
    }),
    email: Joi.string().email().required().messages({
        'string.email': 'Invalid email address',
        'any.required': 'Email is required',
    }),
    role: Joi.string().required().messages({
        'any.required': 'Role is required',
    }),
    password: Joi.string().min(6).required().messages({
        'string.min': 'Password must be at least 6 characters long',
        'any.required': 'Password is required',
    }),
    confirm_password: Joi.string().valid(Joi.ref('password')).required().messages({
        'any.only': 'Confirm Password must match Password',
        'any.required': 'Confirm Password is required',
    }),
    branch: Joi.string().optional(),
    phone: Joi.string().optional(),
});


  

function validateBackoffice(res, data) {
    const { error } = backofficeSchema.validate(data);

    if (error) {
        const errorMessages = [];
        error.details.forEach(detail => {
            errorMessages.push(detail.message);
        });
        sendResponse.validationError(res, errorMessages);
        return false;
    }

    return true;
}

module.exports = {
    validateBackoffice,
};
