const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const transPortSchema = Joi.object({
    branch: Joi.required(),
    destination: Joi.required(),
    transports: Joi.required(),
    supplier: Joi.required(),
    flightNo: Joi.required(),
    arrivalTime: Joi.required(),
    arrivalDate: Joi.optional(),
    departureDate: Joi.optional(),
    departureTime: Joi.required(),
    pickupTime: Joi.optional(),
    dropTime: Joi.optional(),
    pickup: Joi.optional(),
    drop: Joi.optional(),
    vehicleType: Joi.required(),
    totalVehicle: Joi.required(),
    vehicleNo: Joi.required(),
    noOfNights: Joi.optional(),
    noOfDay: Joi.optional(),
    guideName: Joi.optional(),
    guideContactNo: Joi.optional(),
    totalHours: Joi.optional(),
    extraHours: Joi.optional(),
    airportRepName: Joi.optional(),
    airportRepNo: Joi.optional(),
    paxType: Joi.object({
        paxTypeAdult: Joi.required(),
        paxTypeChildren: Joi.required(),
        paxTypeInfant: Joi.required(),
        paxTypeTransPortLeader: Joi.required(),
        paxTypeGuide: Joi.required()
    }).required(),
    firstRemarks: Joi.required(),
    ratePerVehicle: Joi.optional(),
    tax: Joi.required(),
    totalAmount: Joi.required(),
    ratePerVehicleforEightHours: Joi.optional(),
    ratePerExtraHour: Joi.optional(),
    ratePerVehiclePerDay: Joi.optional(),
    RatePerDriverPerDay: Joi.optional(),
    secondRemarks: Joi.required(),
    entityId: Joi.optional(),
    totalTransPortCount:Joi.optional()
});

function validateTransport(res, data) {
    const { error } = transPortSchema.validate(data);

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
    validateTransport,
};
