const Joi = require('joi');
const sendResponse = require('../utils/sendApiResponse');

const hotelSchema = Joi.object({
    branch: Joi.required().messages({
        'any.required': 'Branch is required',
        'string.empty': 'Branch cannot be empty'
    }),
    destination: Joi.required(),
    hotelName: Joi.required(),
    checkIn: Joi.required().messages({
        'any.required': 'Check-in date is required',
    
    }),
    checkOut: Joi.required().messages({
        'any.required': 'Check-out date is required',
    
    }),
    totalNight: Joi.required().messages({
        'any.required': 'Total nights are required',
    }),
    checkOutTime: Joi.required().messages({
        'any.required': 'Check-out time is required',

    }),
    checkInTime: Joi.required().messages({
        'any.required': 'Check-in time is required',

    }),

    beddingType: Joi.object({
        beddingTwin: Joi.required().messages({
            'any.required': 'Bedding Twin is required',
            
            
        }),
        beddingDouble: Joi.required().messages({
            'any.required': 'Bedding Double is required',
            
            
        }),
        beddingSingle: Joi.required().messages({
            'any.required': 'Bedding Single is required',
            
            
        }),
        bedingAdultExtraBed: Joi.required().messages({
            'any.required': 'Bedding Adult Extra Bed is required',
            
            
        }),
        beddingChildExtraBed: Joi.required().messages({
            'any.required': 'Bedding Child Extra Bed is required',
            
            
        }),
        beddigChildBedNo: Joi.required().messages({
            'any.required': 'Bedding Child Bed No is required',
            
            
        }),
        beddingfoc: Joi.required().messages({
            'any.required': 'Bedding FOC is required',
            
            
        }),
    }).required(),

    unitPrice: Joi.object({
        unitPricetwin: Joi.required().messages({
            'any.required': 'Unit Price Twin is required',
            
        }),
        unitPricedouble: Joi.required().messages({
            'any.required': 'Unit Price Double is required',
            
        }),
        unitPricesingle: Joi.required().messages({
            'any.required': 'Unit Price Single is required',
            
        }),
        unitPriceadultExtraBed: Joi.required().messages({
            'any.required': 'Unit Price Adult Extra Bed is required',
            
        }),
        unitPricechildExtraBed: Joi.required().messages({
            'any.required': 'Unit Price Child Extra Bed is required',
            
        }),
        unitPricechildBedNo: Joi.required().messages({
            'any.required': 'Unit Price Child Bed No is required',
            
        }),
        unitPricefoc: Joi.required().messages({
            'any.required': 'Unit Price FOC is required',
            
        }),
    }).required(),

    grossPrice: Joi.object({
        grossPricetwin: Joi.required().messages({
            'any.required': 'Gross Price Twin is required',
            
        }),
        grossPricedouble: Joi.required().messages({
            'any.required': 'Gross Price Double is required',
            
        }),
        grossPricesingle: Joi.required().messages({
            'any.required': 'Gross Price Single is required',
            
        }),
        grossPriceadultExtraBed: Joi.required().messages({
            'any.required': 'Gross Price Adult Extra Bed is required',
            
        }),
        grossPricechildExtraBed: Joi.required().messages({
            'any.required': 'Gross Price Child Extra Bed is required',
            
        }),
        grossPricechildBedNo: Joi.required().messages({
            'any.required': 'Gross Price Child Bed No is required',
            
        }),
        grossPricefoc: Joi.required().messages({
            'any.required': 'Gross Price FOC is required',
            
        }),
    }).required(),

    totalRoom: Joi.required().messages({
        'any.required': 'Total Rooms are required',
        
        
    }),
    totalAmount: Joi.required().messages({
        'any.required': 'Total Amount is required',
        
    }),
    paymentDueDate: Joi.required().messages({
        'any.required': 'Payment Due Date is required',
    
    }),
    voucher: Joi.optional(),
    
    remarks: Joi.required().messages({
        'any.required': 'Remarks are required',
    }),
    entityId: Joi.optional(),
    totalHotelCount:Joi.optional()
});

function validateHotel(res, data) {
    const { error } = hotelSchema.validate(data);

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
    validateHotel,
};
