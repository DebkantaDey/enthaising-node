const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const mealSchema = Joi.object({
    meals: Joi.string().required().messages({
        'any.required': 'Meals is Required',
        'string.empty': 'Meals cannot be empty'
    }),
    date: Joi.date().required().messages({
        'any.required': 'Date is Required',
        'date.base': 'Date must be a valid date'
    }),
    hotel_details: Joi.string().required().messages({
        'any.required': 'Hotel details is Required',
        'date.base': 'Hotel details cannot be empty'
    }),
    transfer: Joi.string().required().messages({
        'any.required': 'Transfer Type is Required',
        'string.empty': 'Transfer Type cannot be empty'
    }),
    pickUpTime: Joi.string().required().messages({
        'any.required': 'Pickup Time is Required',
        'string.empty': 'Pickup Time cannot be empty'
    }),
    paxType: Joi.string().required().messages({
        'any.required': 'Pax Type is Required',
        'string.empty': 'Pax Type cannot be empty'
    }),
    unit_Price: Joi.number().required().messages({
        'any.required': 'Unit Price is Required',
        'string.empty': 'Unit Price must be a number'
    }),
    gross_Price: Joi.number().required().messages({
        'any.required': 'Gross Price is Required',
        'number.base': 'Gross Price must be a number'
    }),
    vehicle_details: Joi.string().required().messages({
        'any.required': 'Vehicle details is Required',
        'string.empty': 'Vehicle details cannot be empty'
    }),
    entityId: Joi.optional(),
    branch: Joi.optional(),
    totalMealCount:Joi.optional()

});

function validateMeal(res, data) {
    const { error } = mealSchema.validate(data);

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
    validateMeal,
};
