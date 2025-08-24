
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ExpenseSchema = new Schema({
    item: { type: String, required: false },
    quantity: { type: Number, required: false },
    pricePerUnit: { type: Number, required: false },
    totalPrice: { type: Number, required: false },
    valueAddedTax: { type: Number, required: false },
    remarks: { type: String }
});

const TourSchema = new Schema({
    tour: { type: String, required: false },
    date: { type: String, required: false },
    noOfAdults: { type: Number, required: false },
    noOfChildren: { type: Number, required: false },
    ratePerPax: { type: Number, required: false },
    ratePerChild: { type: Number, required: false },
    tourPricePerAdult: { type: Number, required: false },
    tourPricePerChild: { type: Number, required: false },
    totalTourPriceAdults: { type: Number, required: false },
    totalTourPriceChildren: { type: Number, required: false },
    commission: { type: Boolean, default: false },
    remarks: { type: String }
});

const paxTypeSchema =new Schema({
    adults: { type: Number, required: false },
    children: { type: Number, required: false },
    infants: { type: Number, required: false },
    tourLeaders: { type: Number, required: false },
    guides: { type: Number, required: false },
    foc: { type: Number, required: false }
});


const GuideSchema = new Schema({
     bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String },
    guideName: { type: String, required: false },
    guideContact: { type: String, required: false },
    nationalIdNo: { type: String, required: false },
    guideLicenseNo: { type: String, required: false },
    licenseValidTill: { type: String, required: false },
    tourStartDate: { type: String, required: false },
    tourStartTime: { type: String, required: false },
    tourEndDate: { type: String, required: false },
    tourEndTime: { type: String, required: false },
    paxType: {type:[paxTypeSchema], required:false },
    noOfDays: { type: Number, required: false },
    noOfNights: { type: Number, required: false },
    guideFeePerDay: { type: Number, required: false },
    guideAccommodationPerNight: { type: Number, required: false },
    totalAmount: { type: Number, required: false },
    remarks: { type: String },
    expenses: [ExpenseSchema],
    tours: [TourSchema],
    totalCommissionTourManager: { type: Number, required: false },
    totalCommissionGuide: { type: Number, required: false },
    totalCommissionDMC: { type: Number, required: false },
    totalAdvance: { type: Number, required: false },
    totalExpense: { type: Number, required: false },
    guidePayDMC: { type: Number, required: false },
    dmcPayGuide: { type: Number, required: false }
},

{
    timestamps:true,  
});

module.exports = mongoose.model('Guide', GuideSchema, 'guides');

