
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const guideInfo = new Schema({
    range: { type: String, required: false },
    valid_till: { type: String, required: false },
    dob: { type: String, required: false },
    guide_national_id_no: { type: String, required: false },
    guide_license_no: { type: String, required: false },
    license_valid_till: { type: String, required: false },
    guide_passport_no: { type: String, required: false },
    passport_valid_till: { type: String, required: false },
    guide_price: { type: String, required: false },
    language_spoken: [{ type: String, required: false }],
});

const GuideSchema = new Schema({
    branch: { type: String },
    title: { type: String, required: false },
    guide_full_name: { type: String, required: false },
    guide_nick_name: { type: String, required: false },
    guide_home_address: { type: String, required: false },
    gender: { type: String, required: false },
    state: { type: String, required: false },
    mobile_no_1: { type: String, required: false },
    mobile_no_2: { type: String, required: false },
    emergency_no: { type: String, required: false },
    destination: { type: String, required: false },
    country: { type: String, required: false },
    pincode: { type: Number, required: false },
    googleLocation:{type:mongoose.Schema.Types.Mixed, required:false},

    guide_info: { type: guideInfo, required: false },

    guide_speciality: { type: String },
    about_guide: { type: String },
    guide_document: { type: String },
    guide_photos: { type: String },
    remarks: { type: String },

    // guideContact: { type: String, required: false },
    // nationalIdNo: { type: String, required: false },
    // guideLicenseNo: { type: String, required: false },
    // licenseValidTill: { type: String, required: false },
    // tourStartDate: { type: String, required: false },
    // tourStartTime: { type: String, required: false },
    // tourEndDate: { type: String, required: false },
    // tourEndTime: { type: String, required: false },
    // paxType: { type: paxTypeSchema, required: false },
    // noOfDays: { type: Number, required: false },
    // noOfNights: { type: Number, required: false },
    // guideFeePerDay: { type: Number, required: false },
    // guideAccommodationPerNight: { type: Number, required: false },
    // totalAmount: { type: Number, required: false },
    // expenses: [ExpenseSchema],
    // tours: [TourSchema],
    // totalCommissionTourManager: { type: Number, required: false },
    // totalCommissionGuide: { type: Number, required: false },
    // totalCommissionDMC: { type: Number, required: false },
    // totalAdvance: { type: Number, required: false },
    // totalExpense: { type: Number, required: false },
    // guidePayDMC: { type: Number, required: false },
    // dmcPayGuide: { type: Number, required: false }
}, {
    timestamps: true
});

module.exports = mongoose.model('ProductGuide', GuideSchema, 'product_guides');
