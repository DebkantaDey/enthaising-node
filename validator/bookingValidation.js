const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const bookingSchema = Joi.object({
    branch: Joi.string().required().messages({
        'any.required': 'Branch is Required',
        'string.empty': 'Branch cannot be empty'
    }),
    agentName: Joi.string().required().messages({
        'any.required': 'Agent Name is Required',
        'string.empty': 'Agent Name cannot be empty'
    }),
    agentHandlingPerson: Joi.string().required().messages({
        'any.required': 'Agent Handling Person is Required',
        'string.empty': 'Agent Handling Person cannot be empty'
    }),
    agentPhoneNo: Joi.string().required().pattern(/^\d+$/).messages({
        'any.required': 'Agent Phone no is Required',
        'string.empty': 'Agent Phone no cannot be empty',
        'string.pattern.base': 'Agent Phone no must be a number'
    }),
    clientName: Joi.string().required().messages({
        'any.required': 'Client Name is Required',
        'string.empty': 'Client Name cannot be empty'
    }),
    clientPhoneNo: Joi.string().required().pattern(/^\d+$/).messages({
        'any.required': 'Client Phone no is Required',
        'string.empty': 'Client Phone no cannot be empty',
        'string.pattern.base': 'Client Phone no must be a number'
    }),
    tourManagerPhoneNo: Joi.string().required().pattern(/^\d+$/).messages({
        'any.required': 'Tour Manager Phone no is Required',
        'string.empty': 'Tour Manager Phone no cannot be empty',
        'string.pattern.base': 'Tour Manager Phone no must be a number'
    }),
    travelers: Joi.number().integer().required().messages({
        'any.required': 'Travelers is Required',
        'number.base': 'Travelers must be a number',
        'number.integer': 'Travelers must be an integer'
    }),
    noOfTourManager: Joi.number().integer().required().messages({
        'any.required': 'No of Tour Manager is Required',
        'number.base': 'No of Tour Manager must be a number',
        'number.integer': 'No of Tour Manager must be an integer'
    }),
    destination: Joi.string().required().messages({
        'any.required': 'Destination is Required',
        'string.empty': 'Destination cannot be empty'
    }),
    noOfGuides: Joi.number().integer().required().messages({
        'any.required': 'No of Guides is Required',
        'number.base': 'No of Guides must be a number',
        'number.integer': 'No of Guides must be an integer'
    }),
    arrivalDate: Joi.date().required().messages({
        'any.required': 'Arrival Date is Required',
        'date.base': 'Arrival Date must be a valid date'
    }),
    departureDate: Joi.date().required().messages({
        'any.required': 'Departure Date is Required',
        'date.base': 'Departure Date must be a valid date'
    }),
    status: Joi.string().optional().messages({
        'string.base': 'Status must be a string'
    }),
});

function validateBooking(res, data) {
    const { error } = bookingSchema.validate(data);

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
    validateBooking,
};

 
 

 
 
 

 
 

 
 
 

 

 
 




 

 
 
 

  
 
 
 



 
 
 





     
 

 

 
 
 
   
 
 
 
 
 












 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 

