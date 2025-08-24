const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const flightSchema = Joi.object({
    branch: Joi.required(),
    flight_number: Joi.required(),
    airport_code: Joi.required(),
    airport_name: Joi.required(),
    arrival_date: Joi.required(),
    departure_date: Joi.required(),
    departure_city: Joi.required(),
    arrival_city: Joi.required(),
    departure_time: Joi.required(),
    arrival_time: Joi.required(),
    flight_api_details: Joi.required(),
    adults: Joi.required(),
    children: Joi.required(),
    infants: Joi.required(),
    tour_manager: Joi.required(),
    total_pax: Joi.required(),
});

function validateFlight(res, data) {
    const { error } = flightSchema.validate(data);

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
    validateFlight,
};
