const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const tourProductSchema = new Schema({
    tourName: { type: String, required: true },
    tourAddress: { type: String, required: true },
    tourCategory: { type: String, required: false },
    stateOrProvince: { type: String, required: true },
    country: { type: String, required: true },
    destinationCity: { type: String, required: true },
    pinCode: { type: String, required: true },
    phoneNo: { type: String, required: true },
    supplier: { type: String, required: true },
    salesOfficePhoneNo: { type: String, required: false },
    salesMobileNo1: { type: String, required: false },
    salesMobileNo2: { type: String, required: false }
});

const tourContractPriceSchema = new Schema({
    contractType: { type: String, required: false },
    boat: { type: String, required: false },
    vat: { type: String, required: false },
    
    netAdultPrice: { type: String, required: false },
    netchildPrice: { type: String, required: false },
    sicTransferNetPrice: { type: String, required: false },
    adultPrice: { type: String, required: false },
    childPrice: { type: String, required: false },
    sicTransferPrice: { type: String, required: false },
    
    privateBoatnetPrice: { type: String, required: false },
    privateBoatPrice: { type: String, required: false },
})

const tourContractSchema = new Schema({
    
    range: {type:String, required:false},
    validDate:{ type: String, required: false},
    ShowTime: [{ type: String, required: false }],
    operatingDays: { type: Object, required: true },
    contractMealAndPrice: [{ type: tourContractPriceSchema, required:false}],
    
    phoneNo:{ type: String, required: false},
});

const TourSchema = new Schema({

    branch: { type: String, required: true },
    tourProducts: tourProductSchema,
    tourContract: { type: tourContractSchema },
    tourHighlites:{type:String},
    tourPhotos:[{type:String, required:false}],
    aboutTour:{type:String, required:false},
    internalRemark:{type:String, required:false},
    googleLocation:{type:mongoose.Schema.Types.Mixed, required:false},
    // googleLocation:{type:String, required:false},
    uploadTourPresentation:{type:String, required:false},


}, {
    timestamps: true,
});

module.exports = mongoose.model('ProductTour', TourSchema, 'product_tours');
