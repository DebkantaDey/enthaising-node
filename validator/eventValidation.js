const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const eventSchema = Joi.object({
    bookingId: Joi.optional(),
    branch: Joi.optional(),
    date: Joi.optional(),
    itemName: Joi.optional(),
    noOfItems: Joi.optional(),
    unitPrice: Joi.optional(),
    totalPrice: Joi.optional(),
    tax: Joi.optional(),
    totalAmount: Joi.optional(),
    remarks: Joi.optional(),
    valueTax: Joi.optional(),
});

function validateEvent(res, data) {
    const { error } = eventSchema.validate(data);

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
    validateEvent,
};
