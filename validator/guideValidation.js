const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');


const expenseSchema = Joi.object({
    item: Joi.required(),
    quantity: Joi.required(),
    pricePerUnit: Joi.required(),
    totalPrice: Joi.required(),
    valueAddedTax: Joi.required(),
    remarks: Joi.optional(),
});

const tourSchema = Joi.object({
    tour: Joi.required(),
    date: Joi.required(),
    noOfAdults: Joi.required(),
    noOfChildren: Joi.required(),
    ratePerPax: Joi.required(),
    ratePerChild: Joi.required(),
    tourPricePerAdult: Joi.required(),
    tourPricePerChild: Joi.required(),
    totalTourPriceAdults: Joi.required(),
    totalTourPriceChildren: Joi.required(),
    commission: Joi.optional(),
    remarks: Joi.optional(),
});

const guideSchema = Joi.object({
    guideName: Joi.required(),
    guideContact: Joi.required(),
    nationalIdNo: Joi.required(),
    guideLicenseNo: Joi.required(),
    licenseValidTill: Joi.required(),
    tourStartDate: Joi.required(),
    tourStartTime: Joi.required(),
    tourEndDate: Joi.required(),
    tourEndTime: Joi.required(),
    paxType: Joi.object({
        adults: Joi.required(),
        children: Joi.required(),
        infants: Joi.required(),
        tourLeaders: Joi.required(),
        guides: Joi.required(),
        foc: Joi.required(),
    }).required(),
    noOfDays: Joi.required(),
    noOfNights: Joi.required(),
    guideFeePerDay: Joi.required(),
    guideAccommodationPerNight: Joi.required(),
    totalAmount: Joi.required(),
    remarks: Joi.optional(),
    expenses: Joi.array().items(expenseSchema).optional(),
    tours: Joi.array().items(tourSchema).optional(),
    totalCommissionTourManager: Joi.required(),
    totalCommissionGuide: Joi.required(),
    totalCommissionDMC: Joi.required(),
    totalAdvance: Joi.required(),
    totalExpense: Joi.required(),
    guidePayDMC: Joi.required(),
    dmcPayGuide: Joi.required(),
    dmcPayGuide: Joi.required(),
    entityId: Joi.optional(),
    totalGuideCount:Joi.optional()
});

function validateGuide(res, data) {
    const { error } = guideSchema.validate(data);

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
    validateGuide,
};
