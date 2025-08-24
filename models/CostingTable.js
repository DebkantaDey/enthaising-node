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
    _id:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    price_per_pax:{ type: String, required: false, set: v => v ? Number(v) : v   },
    max_pax_per_coach:{ type: String, required: false, set: v => v ? Number(v) : v   },
    no_of_days:{ type: String, required: false, set: v => v ? Number(v) : v   },
    twin_double:{ type: String, required: false, set: v => v ? Number(v) : v   },
    single:{ type: String, required: false, set: v => v ? Number(v) : v   },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
    selected_coach:{ type: String, required: false },
    coach_combinations:{ type: Array, required: false },
});
const guide = new Schema({
    index_id:{ type: String, required: false },
    _id:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    fees:{ type: String, required: false, set: v => v ? Number(v) : v   },
    location:{ type: String, required: false, set: v => v ? String(v) : v   },
    fees_per_pax:{ type: String, required: false, set: v => v ? Number(v) : v   },
    remarks:{ type: String, required: false },
});
const water = new Schema({
    _id:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    price_per_bottel:{ type: String, required: false, set: v => v ? Number(v) : v   },
    twin_double:{ type: String, required: false, set: v => v ? Number(v) : v   },
    single:{ type: String, required: false, set: v => v ? Number(v) : v   },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
    remarks:{ type: String, required: false },
});
const misc = new Schema({
    isMisc:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    twin_double:{ type: String, required: false },
    single:{ type: String, required: false },
    adult_extra_bed:{ type: String, required: false },
    child_extra_bed:{ type: String, required: false },
    child_no_bed:{ type: String, required: false },
    remarks:{ type: String, required: false },
});
const hotels = new Schema({
    index_id:{ type: String, required: false },
    _id:{ type: String, required: false },
    hotel_name:{ type: String, required: false },
    no_of_adult:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    no_of_child:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    no_of_nights:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    price:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    twin_double:{ type: String, required: false, set: v => v ? Number(v) : v   },
    single:{ type: String, required: false, set: v => v ? Number(v) : v   },
    adult_extra_bed:{ type: String, required: false, set: v => v ? Number(v) : v   },
    child_extra_bed:{ type: String, required: false, set: v => v ? Number(v) : v   },
    child_no_bed:{ type: String, required: false, set: v => v ? Number(v) : v   },
    is_check_adult:{ type: Boolean, required: false, set: v => v ? Boolean(v) : v  },
    is_check_child:{ type: Boolean, required: false, set: v => v ? Boolean(v) : v },
    is_check_child_no:{ type: Boolean, required: false, set: v => v ? Boolean(v) : v  },
    item_details:{ type: Object, required: false },
    remarks:{ type: String, required: false },
});
const tour = new Schema({
    index_id:{ type: String, required: false },
    _id:{ type: String, required: false },
    tour_name:{ type: String, required: false },
    no_of:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    tour_price:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    tour_config:{ type: String, required: false },
    price_per_pax:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    tour_contract: [{ type: Object, required: false }],
    
    transfer_id:{ type: String, required: false },
    transfer_config:{ type: String, required: false },
    transfer_contract: [{ type: Object, required: false }],
    item_details:{ type: Object, required: false },
    remarks:{ type: String, required: false },
});
const transports = new Schema({
    index_id:{ type: String, required: false },
    _id:{ type: String, required: false },
    no_of:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    price_per_pax:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    transport_price:{ type: Number, required: false, set: v => v ? Number(v) : v   },
    transfer_id:{ type: String, required: false },
    transfer_config:{ type: String, required: false },
    transport_from:{ type: String, required: false },
    transport_to:{ type: String, required: false },
    transfer_contract: [{ type: Object, required: false }],
    item_details:{ type: Object, required: false },
    remarks:{ type: String, required: false },
});
const meal = new Schema({
    index_id:{ type: String, required: false },
    _id:{ type: String, required: false },
    meal_destination:{ type: String, required: false },
    meal_config:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    meal_price:{ type: String,Number, required: false, set: v => v ? Number(v) : v   },
    price_per_pax:{ type: String,Number, required: false, set: v => v ? Number(v) : v   },

    transfer_id:{ type: String, required: false },
    transfer_config:{ type: String, required: false },
    transfer_contract: [{ type: Object, required: false }],
    item_details:{ type: Object, required: false },
    meal_contract:[{ type: Object, required: false }],
    remarks:{ type: String, required: false },
});
const vehicle = new Schema({
    _id:{ type: String, required: false },
    vehicle_name:{ type: String, required: false },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v   },
    selected_contract:{ type: String, required: false },
    item_details:{ type: Object, required: false },
    remarks:{ type: String, required: false },
});
const guideAccommodation = new Schema({
    fees:{ type: String, required: false, set: v => v ? Number(v) : v   },
    no_of_nights:{ type: Number, required: false, set: v => v ? Number(v) : v  },
    fees_per_pax:{ type: Number, required: false, set: v => v ? Number(v) : v },
    no_of:{ type: String, required: false, set: v => v ? Number(v) : v },
    toggle:{ type: String, required: false },
    remarks:{ type: String, required: false },
});


//DESTINATION
const destinationTypeSchema = new Schema({
    index_id: { type: String },
    destination_id: { type: String },
    destination_name: [{ type: String }],
    // flightDetails: {type:flightDetailsSchema},
    vehicle: {type:vehicle},
    coach: {type:coachSchema},
    water: {type:water},
    hotels: [{type:hotels}],
    tour: [{type:tour}], 
    transports: [{type: transports}], 
    meal: [{type:meal}],
    misc: {type:misc},
    // eventDetails: {type:eventDetailsSchema},
    guide: [{type:guide}],
    guide_accommodation: {type:guideAccommodation},
});


//COSTING
const CostingTableSchema = new Schema(
    {
        costingId: { type: String, required: true },
        index_id: { type: String, required: true },
        costing_objectId: { type: Schema.Types.ObjectId, ref: 'Costing', required: true  },
        branch: { type: String, required: true },
        agentId: { type: Schema.Types.ObjectId, ref: 'User', required: true  },
        selected_curency: { type: String, required: false  },
        curency_symbol: { type: String, required: false  },
        curency_price: { type: Number, required: false, set: v => v ? Number(v) : v    },
        setMarkup: { type: Number, required: false, set: v => v ? Number(v) : v    },
        setMarkup_perpax: { type: Number, required: false, set: v => v ? Number(v) : v    },
        atta: { type: Object, required: false  },
        insurance: { type: Object, required: false  },
        total_net_rate:{ 
            twin_double:{type: Number},
            single:{type: Number},
        },
        total_net:{ 
            twin_double:{type: Number},
            single:{type: Number},
            twin_double_perpax:{type: Number},
            single_perpax:{type: Number},
        },
        markup:{ 
            twin_double:{type: Number},
            single:{type: Number},
            twin_double_perpax:{type: Number},
            single_perpax:{type: Number},
        },
        gross_rate:{ 
            twin_double:{type: Number},
            single:{type: Number},
            twin_double_perpax:{type: Number},
            single_perpax:{type: Number},
        },
        destinations: [{ type: destinationTypeSchema }],
        status: { type: String }, 
    },
    
    {
        timestamps: true,
    }
);

// Middleware to update 'Costing' schema
CostingTableSchema.post('save', async function (doc, next) {
    console.log('CostingTableSchema-save-', doc);
    // return
    try {
        const Costing = mongoose.model('Costing');
        // Find the related Costing document and push the new CostingTable ID
        await Costing.findByIdAndUpdate(
            doc.costing_objectId,
            { $push: { costings: doc._id } },
            { new: true }
        );
        next();
    } catch (error) {
        next(error);
    }
});


// CostingSchema.index({ agentId: 1 });
// CostingSchema.index({ branch: 1 });

module.exports = mongoose.model('CostingTable', CostingTableSchema, 'costing_tables');
