const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const tourSchema = Joi.object({
    branch: Joi.string().required().messages({
        'any.required': 'Branch is required',
        'string.empty': 'Branch cannot be empty'
    }),
    supplier: Joi.string().required().messages({
        'any.required': 'Supplier is required',
        'string.empty': 'Supplier cannot be empty'
    }),
    date: Joi.date().required().messages({
        'any.required': 'Date is required',
        'date.base': 'Date must be a valid date'
    }),
    transferType: Joi.string().required().messages({
        'any.required': 'Transfer Type is required',
        'string.empty': 'Transfer Type cannot be empty'
    }),
    tourTime: Joi.string().required().messages({
        'any.required': 'Tour Time is required',
        'string.empty': 'Tour Time cannot be empty'
    }),
    pickupTime: Joi.string().required().messages({
        'any.required': 'Pickup Time is required',
        'string.empty': 'Pickup Time cannot be empty'
    }),
    paxType: Joi.object({
        paxTypeAdult: Joi.number().integer().required().messages({
            'any.required': 'Pax Type Adult is required',
            'number.base': 'Pax Type Adult must be a number',
            'number.integer': 'Pax Type Adult must be an integer'
        }),
        paxTypechildren: Joi.number().integer().required().messages({
            'any.required': 'Pax Type Children is required',
            'number.base': 'Pax Type Children must be a number',
            'number.integer': 'Pax Type Children must be an integer'
        }),
        paxTypeInfant: Joi.number().integer().required().messages({
            'any.required': 'Pax Type Infant is required',
            'number.base': 'Pax Type Infant must be a number',
            'number.integer': 'Pax Type Infant must be an integer'
        }),
        paxTypetourLeader: Joi.number().integer().required().messages({
            'any.required': 'Pax Type Tour Leader is required',
            'number.base': 'Pax Type Tour Leader must be a number',
            'number.integer': 'Pax Type Tour Leader must be an integer'
        }),
        paxTypeguide: Joi.number().integer().required().messages({
            'any.required': 'Pax Type Guide is required',
            'number.base': 'Pax Type Guide must be a number',
            'number.integer': 'Pax Type Guide must be an integer'
        }),
        paxTypefoc: Joi.number().integer().required().messages({
            'any.required': 'Pax Type FOC is required',
            'number.base': 'Pax Type FOC must be a number',
            'number.integer': 'Pax Type FOC must be an integer'
        }),
    }).required(),

    unitPrice: Joi.object({
        unitPriceAdult: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price Adult is required',
            'number.base': 'Unit Price Adult must be a number',
            'number.float': 'Unit Price Adult must be a float'
        }),
        unitPricechildren: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price Children is required',
            'number.base': 'Unit Price Children must be a number',
            'number.float': 'Unit Price Children must be a float'
        }),
        unitPriceInfant: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price Infant is required',
            'number.base': 'Unit Price Infant must be a number',
            'number.float': 'Unit Price Infant must be a float'
        }),
        unitPricetourLeader: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price Tour Leader is required',
            'number.base': 'Unit Price Tour Leader must be a number',
            'number.float': 'Unit Price Tour Leader must be a float'
        }),
        unitPriceguide: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price Guide is required',
            'number.base': 'Unit Price Guide must be a number',
            'number.float': 'Unit Price Guide must be a float'
        }),
        unitPricefoc: Joi.number().precision(2).required().messages({
            'any.required': 'Unit Price FOC is required',
            'number.base': 'Unit Price FOC must be a number',
            'number.float': 'Unit Price FOC must be a float'
        }),
    }).required(),

    grossPrice: Joi.object({
        grossPriceAdult: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price Adult is required',
            'number.base': 'Gross Price Adult must be a number',
            'number.float': 'Gross Price Adult must be a float'
        }),
        grossPricechildren: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price Children is required',
            'number.base': 'Gross Price Children must be a number',
            'number.float': 'Gross Price Children must be a float'
        }),
        grossPriceInfant: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price Infant is required',
            'number.base': 'Gross Price Infant must be a number',
            'number.float': 'Gross Price Infant must be a float'
        }),
        grossPricetourLeader: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price Tour Leader is required',
            'number.base': 'Gross Price Tour Leader must be a number',
            'number.float': 'Gross Price Tour Leader must be a float'
        }),
        grossPriceguide: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price Guide is required',
            'number.base': 'Gross Price Guide must be a number',
            'number.float': 'Gross Price Guide must be a float'
        }),
        grossPricefoc: Joi.number().precision(2).required().messages({
            'any.required': 'Gross Price FOC is required',
            'number.base': 'Gross Price FOC must be a number',
            'number.float': 'Gross Price FOC must be a float'
        }),
    }).required(),

    totalNoofPax: Joi.string().required().messages({
        'any.required': 'Total Number of Pax is required',
        'string.empty': 'Total Number of Pax cannot be empty'
    }),
    totalAmount: Joi.number().precision(2).required().messages({
        'any.required': 'Total Amount is required',
        'number.base': 'Total Amount must be a number',
        'number.float': 'Total Amount must be a float'
    }),
    PaymentDueDate: Joi.date().required().messages({
        'any.required': 'Payment Due Date is required',
        'date.base': 'Payment Due Date must be a valid date'
    }),
    voucher: Joi.string().required().messages({
        'any.required': 'Voucher is required',
        'string.empty': 'Voucher cannot be empty'
    }),
    firstRemarks: Joi.string().required().messages({
        'any.required': 'First Remarks are required',
        'string.empty': 'First Remarks cannot be empty'
    }),
    pickup: Joi.string().required().messages({
        'any.required': 'Pickup is required',
        'string.empty': 'Pickup cannot be empty'
    }),
    drop: Joi.string().required().messages({
        'any.required': 'Drop is required',
        'string.empty': 'Drop cannot be empty'
    }),
    vehicleType: Joi.string().required().messages({
        'any.required': 'Vehicle Type is required',
        'string.empty': 'Vehicle Type cannot be empty'
    }),
    noOfVehicle: Joi.number().integer().required().messages({
        'any.required': 'Number of Vehicles is required',
        'number.base': 'Number of Vehicles must be a number',
        'number.integer': 'Number of Vehicles must be an integer'
    }),
    driverName: Joi.string().required().messages({
        'any.required': 'Driver Name is required',
        'string.empty': 'Driver Name cannot be empty'
    }),
    driverContactNo: Joi.number().required().messages({
        'any.required': 'Driver Contact Number is required',
        'number.base': 'Driver Contact Number must be a number'
    }),
    ratePerVehicle: Joi.number().precision(2).required().messages({
        'any.required': 'Rate per Vehicle is required',
        'number.base': 'Rate per Vehicle must be a number',
        'number.float': 'Rate per Vehicle must be a float'
    }),
    tax: Joi.string().required().messages({
        'any.required': 'Tax is required',
        'string.empty': 'Tax cannot be empty'
    }),
    totalAmount: Joi.number().precision(2).required().messages({
        'any.required': 'Total Amount is required',
        'number.base': 'Total Amount must be a number',
        'number.float': 'Total Amount must be a float'
    }),
    secondRemarks: Joi.string().required().messages({
        'any.required': 'Second Remarks are required',
        'string.empty': 'Second Remarks cannot be empty'
    }),
    entityId: Joi.optional(),
    totalTourCount:Joi.optional()
});

function validateTour(res, data) {
    const { error } = tourSchema.validate(data);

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
    validateTour,
};
