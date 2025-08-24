const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const paxTypeSchema = new Schema({
    paxTypeAdult: { type: Number, required: false, default: "" },
    paxTypechildren: { type: Number, required: false, default: "" },
    paxTypeInfant: { type: Number, required: false, default: "" },
    paxTypetourLeader: { type: Number, required: false, default: "" },
    paxTypeguide: { type: Number, required: false, default: "" },
    paxTypefoc: { type: Number, required: false, default: "" },
});

const unitPriceSchema = new Schema({
    unitPriceAdult: { type: Number, required: false, default: "" },
    unitPricechildren: { type: Number, required: false, default: "" },
    unitPriceInfant: { type: Number, required: false, default: "" },
    unitPricetourLeader: { type: Number, required: false, default: "" },
    unitPriceguide: { type: Number, required: false, default: "" },
    unitPricefoc: { type: Number, required: false, default: "" },
});

const grossPriceSchema = new Schema({
    grossPriceAdult: { type: Number, required: false, default: "" },
    grossPricechildren: { type: Number, required: false, default: "" },
    grossPriceInfant: { type: Number, required: false, default: "" },
    grossPricetourLeader: { type: Number, required: false, default: "" },
    grossPriceguide: { type: Number, required: false, default: "" },
    grossPricefoc: { type: Number, required: false, default: "" },
});

const TourSchema = new Schema({
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String, required: false, default: "" },
    product_id: { type: Schema.Types.ObjectId, ref: 'ProductTour', required: true },
    supplier: { type: String, required: false, default: "" },
    date: { type: String, required: false, default: "" },
    transferType: { type: String, required: false, default: "" },
    tourTime: { type: String, required: false, default: "" },
    pickupTime: { type: String, required: false, default: "" },
    totalNoofPax: { type: String, required: false, default: "" },
    totalAmount: { type: Number, required: false, default: "" },
    PaymentDueDate: { type: String, required: false, default: "" },
    voucher: { type: String, required: false, default: "" },
    firstRemarks: { type: String, required: false, default: "" },
    supplier_two: { type: String, required: false, default: "" },
    pickupLocation: { type: String, required: false, default: "" },
    drop: { type: String, required: false, default: "" },
    vehicleType: { type: String, required: false, default: "" },
    noOfVehicle: { type: Number, required: false, default: "" },
    driverName: { type: String, required: false, default: "" },
    driverContactNo: { type: Number, required: false, default: "" },
    ratePerVehicle: { type: Number, required: false, default: "" },
    tax: { type: String, required: false, default: "" },
    totalAmount_two: { type: Number, required: false, default: "" },
    secondRemarks: { type: String, required: false, default: "" },
    
    tourName: { type: String, required: false, default: "" },
    confirmationNo: { type: String, required: false, default: "" },
    confirmationBy: { type: String, required: false, default: "" },
    status: { type: String, required: false, default: "" },
    hotelName: { type: String, required: false, default: "" },
    valueAddedTax: { type: String, required: false, default: "" },

    
    paxType: { type: paxTypeSchema, required: false},
    unitPrice: { type: unitPriceSchema, required: false},
    grossPrice: { type: grossPriceSchema, required: false},
}, 

{
    timestamps: true
}
);

module.exports = mongoose.model('Tour', TourSchema, 'tours');
