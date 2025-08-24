const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const paxTypeSchema = new Schema({
    pax_Adult: {type: Number, required: false},
    pax_Child: {type: Number, required: false},
    pax_Infant: {type: Number, required: false},
    pax_TourLeader: {type: Number, required: false},
    pax_Guide: {type: Number, required: false},
    paxFoc: {type: Number, required: false},
})

const unitPriceTypeSchema = new Schema({
    unit_PriceAdult: {type: Number, required: false},
    unit_PriceChild: {type: Number, required: false},
    unit_PriceInfant: {type: Number, required: false},
    unit_PriceTourLeader: {type: Number, required: false},
    unit_PriceGuide: {type: Number, required: false},
    unit_PriceFoc: {type: Number, required: false},
})

const grossPriceTypeSchema = new Schema({
    gross_PriceAdult: {type: Number, required: false},
    gross_PriceChild: {type: Number, required: false},
    gross_PriceInfant: {type: Number, required: false},
    gross_PriceTourLeader: {type: Number, required: false},
    gross_PriceGuide: {type: Number, required: false},
    gross_PriceFoc: {type: Number, required: false},
})

const vehicleTypeSchema = new Schema({
    vehicle_Supplier: {type: String, required: false},
    vehicle_Pickup: {type: String, required: false},
    vehicle_Drop: {type: String, required: false},
    vehicle_Type: {type: String, required: false},
    vehicle_DriverName: {type: String, required: false},
    vehicle_DriverContact: {type: Number, required: false},
    noOf_Vehicles: {type: Number, required: false},
    ratePer_Vehicle: {type: Number, required: false},
    vahicle_value_added_tax: {type: String, required: false},
    vahicle_remarks: {type: String, required: false},
})



const MealsSchema = new Schema({
     bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String },
    product_id: { type: Schema.Types.ObjectId, ref: 'ProcuctMeal', required: true },
    mealsNumber: { type: String, required: false },
    meals: { type: String, required: false },
    date: { type: String, required: false },
    hotel_details: { type: String, required: false },
    transfer: { type: String, required: false },
    pickUpTime: { type: String, required: false },

    restaurant: { type: String, required: false },
    valueAddedTax_1: { type: String, required: false },
    valueAddedTax_2: { type: String, required: false },
    total_no_of_pax: { type: String, required: false },
    total_amount_1: { type: String, required: false },
    total_amount_2: { type: String, required: false },
    payment_due_date: { type: String, required: false },
    voucher: { type: String, required: false },
    remarks: { type: String, required: false },
    status: { type: String, required: false },


    paxType: {type: paxTypeSchema, required: false},
    unit_Price: {type: unitPriceTypeSchema, required: false},
    gross_Price: {type: grossPriceTypeSchema, required: false},
    vehicle_details: {type: vehicleTypeSchema, required: false}

}, 
{
    timestamps: true
});


module.exports = mongoose.model('Meal', MealsSchema, 'meal');















