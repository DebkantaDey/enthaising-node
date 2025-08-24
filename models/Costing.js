const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// const flightDetailsSchema = new Schema({
//     adults: { type: Number, required: false },
//     children: { type: Number, required: false },
//     infants: { type: Number, required: false },
//     totalPax: { type: Number, required: false }
// });

// // Hotel
// const BeddingTypeSchema = new Schema({
//     beddingTwin: { type: Number, required: false },
//     beddingDouble: { type: Number, required: false },
//     beddingSingle: { type: Number, required: false },
//     bedingAdultExtraBed: { type: Number, required: false },
//     beddingChildExtraBed: { type: Number, required: false },
//     beddigChildBedNo: { type: Number, required: false },
//     beddingfoc: { type: Number, required: false },
// });
// const unitPriceTypeSchema = new Schema({
//     unitPricetwin: { type: Number, required: false },
//     unitPricedouble: { type: Number, required: false },
//     unitPricesingle: { type: Number, required: false },
//     unitPriceadultExtraBed: { type: Number, required: false },
//     unitPricechildExtraBed: { type: Number, required: false },
//     unitPricechildBedNo: { type: Number, required: false },
//     unitPricefoc: { type: Number, required: false },
// });
// const grossPriceTypeSchema = new Schema({
//     grossPricetwin: { type: Number, required: false },
//     grossPricedouble: { type: Number, required: false },
//     grossPricesingle: { type: Number, required: false },
//     grossPriceadultExtraBed: { type: Number, required: false },
//     grossPricechildExtraBed: { type: Number, required: false },
//     grossPricechildBedNo: { type: Number, required: false },
//     grossPricefoc: { type: Number, required: false },
// });
// const hotelDetailsSchema = new Schema({
//     totalNight: { type: Number, required: false },
//     checkOutTime: { type: String, required: false },
//     checkInTime: { type: String, required: false },
//     beddingType: { type: BeddingTypeSchema, required: false },
//     unitPrice: { type: unitPriceTypeSchema, required: false },
//     grossPrice: { type: grossPriceTypeSchema, required: false },
//     totalRoom: { type: Number, required: false },
//     totalAmount: { type: Number, required: false },
// });

// // Meal
// const mealPaxTypeSchema = new Schema({
//     pax_Adult: {type: Number, required: false},
//     pax_Child: {type: Number, required: false},
//     pax_Infant: {type: Number, required: false},
//     pax_TourLeader: {type: Number, required: false},
//     pax_Guide: {type: Number, required: false},
//     paxFoc: {type: Number, required: false},
// })

// const mealUnitPriceTypeSchema = new Schema({
//     unit_PriceAdult: {type: Number, required: false},
//     unit_PriceChild: {type: Number, required: false},
//     unit_PriceInfant: {type: Number, required: false},
//     unit_PriceTourLeader: {type: Number, required: false},
//     unit_PriceGuide: {type: Number, required: false},
//     unit_PriceFoc: {type: Number, required: false},
// })

// const mealGrossPriceTypeSchema = new Schema({
//     gross_PriceAdult: {type: Number, required: false},
//     gross_PriceChild: {type: Number, required: false},
//     gross_PriceInfant: {type: Number, required: false},
//     gross_PriceTourLeader: {type: Number, required: false},
//     gross_PriceGuide: {type: Number, required: false},
//     gross_PriceFoc: {type: Number, required: false},
// })

// const mealDetailsSchema = new Schema({
//     paxType: {type: mealPaxTypeSchema, required: false},
//     unit_Price: {type: mealUnitPriceTypeSchema, required: false},
//     gross_Price: {type: mealGrossPriceTypeSchema, required: false},

// });

// // TOUR
// const tourPaxTypeSchema = new Schema({
//     paxTypeAdult: { type: Number, required: false },
//     paxTypechildren: { type: Number, required: false },
//     paxTypeInfant: { type: Number, required: false },
//     paxTypetourLeader: { type: Number, required: false },
//     paxTypeguide: { type: Number, required: false },
//     paxTypefoc: { type: Number, required: false },
// });

// const tourUnitPriceSchema = new Schema({
//     unitPriceAdult: { type: Number, required: false },
//     unitPricechildren: { type: Number, required: false },
//     unitPriceInfant: { type: Number, required: false },
//     unitPricetourLeader: { type: Number, required: false },
//     unitPriceguide: { type: Number, required: false },
//     unitPricefoc: { type: Number, required: false },
// });

// const tourGrossPriceSchema = new Schema({
//     grossPriceAdult: { type: Number, required: false },
//     grossPricechildren: { type: Number, required: false },
//     grossPriceInfant: { type: Number, required: false },
//     grossPricetourLeader: { type: Number, required: false },
//     grossPriceguide: { type: Number, required: false },
//     grossPricefoc: { type: Number, required: false },
// });

// const tourDetailsSchema = new Schema({
//     totalNoofPax: { type: String, required: false },
//     vehicleType: { type: String, required: false },
//     paxType: { type: tourPaxTypeSchema, required: false },
//     unitPrice: { type: tourUnitPriceSchema, required: false },
//     grossPrice: { type: tourGrossPriceSchema, required: false },

// });


// // TRANSPORT 
// const trasnportPaxTypeSchema = new Schema({
//     paxTypeAdult: { type: Number, required: false },
//     paxTypeChildren: { type: Number, required: false },
//     paxTypeInfant: { type: Number, required: false },
//     paxTypeTransPortLeader: { type: Number, required: false },
//     paxTypeGuide: { type: Number, required: false }
// });
// const transPortDetailsSchema = new Schema({
//     vehicleType: { type: String, required: false },
//     totalVehicle: { type: Number, required: false },
//     paxType: { type: trasnportPaxTypeSchema, required: false },

// });


// //MISC
// const miscDetailsSchema = new Schema({
//     totalPrice: { type: Number, required: false },
// });


// //EVENT
// const eventDetailsSchema = new Schema({
//     noOfItem: { type: Number, required: false },
//     unitPrice: { type: Number, required: false },
//     totalPrice: { type: Number, required: false }, 
//     tax: { type: String, required: false },
// });


// //GUIDE
// const guideExpenseSchema = new Schema({
//     item: { type: String, required: false },
//     quantity: { type: Number, required: false },
//     pricePerUnit: { type: Number, required: false },
//     totalPrice: { type: Number, required: false },
//     valueAddedTax: { type: Number, required: false },
//     remarks: { type: String }
// });

// const guideTourSchema = new Schema({
//     tour: { type: String, required: false },
//     date: { type: String, required: false },
//     noOfAdults: { type: Number, required: false },
//     noOfChildren: { type: Number, required: false },
//     ratePerPax: { type: Number, required: false },
//     ratePerChild: { type: Number, required: false },
//     tourPricePerAdult: { type: Number, required: false },
//     tourPricePerChild: { type: Number, required: false },
//     totalTourPriceAdults: { type: Number, required: false },
//     totalTourPriceChildren: { type: Number, required: false },
//     commission: { type: Boolean, default: false },
//     remarks: { type: String }
// });

// const guidePaxTypeSchema =new Schema({
//     adults: { type: Number, required: false },
//     children: { type: Number, required: false },
//     infants: { type: Number, required: false },
//     tourLeaders: { type: Number, required: false },
//     guides: { type: Number, required: false },
//     foc: { type: Number, required: false }
// });

// const guideDetailsSchema = new Schema({
//     noOfDays: { type: Number, required: false },
//     noOfNights: { type: Number, required: false },
//     guideFeePerDay: { type: Number, required: false },
//     totalCommissionGuide: { type: Number, required: false },
//     totalCommissionDMC: { type: Number, required: false },
//     totalAdvance: { type: Number, required: false },
//     totalExpense: { type: Number, required: false },
//     paxType: {type:[guidePaxTypeSchema], required:false },
//     expenses: [guideExpenseSchema],
//     tours: [guideTourSchema],
// });

// Nishant's schema
const coachSchema = new Schema({
    coach_id:{ type: String, required: false },
    no_of_coach:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const guide = new Schema({
    guide_id:{ type: String, required: false },
    no_of_guide:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const water = new Schema({
    water_id:{ type: String, required: false },
    no_of_water:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const atta = new Schema({
    isAtta:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const insurance = new Schema({
    isSnsurance:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const misc = new Schema({
    isMisc:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const hotels = new Schema({
    hotel_id:{ type: String, required: false },
    hotel_name:{ type: String, required: false },
    no_of_nights:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});
const tour = new Schema({
    tour_id:{ type: String, required: false },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
});



//DESTINATION
const destinationTypeSchema = new Schema({
    index_id: { type: String },
    destination_id: { type: String },
    destination_name: { type: String },
    child_no_bed: { type: String },
    extra_adult_bed: { type: String },
    extra_child_bed: { type: String },
    // flightDetails: {type:flightDetailsSchema},
    coach: {type:coachSchema},
    insurance: {type:insurance},
    atta: {type:atta},
    water: {type:water},
    hotel: {type:hotels},
    // mealDetails: {type:mealDetailsSchema},
    tour: {type:tour}, 
    // transportDetails: {type:transPortDetailsSchema},
    misc: {type:misc},
    // eventDetails: {type:eventDetailsSchema},
    guide: {type:guide},
});


//COSTING
const CostingSchema = new Schema(
    {
        costingId: { type: String, required: true, unique:true },
        branch: { type: String },
        isConvertToBooking: { type: Boolean, required: true},
        agentId: { type: Schema.Types.ObjectId, ref: 'User', required: true  },
        costings: [{ type: Schema.Types.ObjectId, ref: 'CostingTable' }],
        start_date: { type: String, required: false},
        end_date: { type: String, required: false},
        costing_type: { type: String, required: false},
        noOfAdults: { type: Number, min: 0, required: false },
        noOfChildren: { type: Number, min: 0, required: false },
        noOfInfant: { type: Number, min: 0, required: false },
        noOfDays: { type: Number, min: 0, required: false },
        noOfNights: { type: Number, min: 0, required: false },
        noOfGuides: { type: Number, min: 0, required: false },
        lastModified: { type: Date, required: false },
        // destinations: { type: destinationTypeSchema },
        status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    },
    
    {
        timestamps: true,
    }
);

// CostingSchema.index({ agentId: 1 });
// CostingSchema.index({ branch: 1 });

module.exports = mongoose.model('Costing', CostingSchema, 'costings');
