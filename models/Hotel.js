const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BeddingTypeSchema = new Schema({
    beddingTwin: { type: Number, required: false },
    beddingDouble: { type: Number, required: false },
    beddingSingle: { type: Number, required: false },
    bedingAdultExtraBed: { type: Number, required: false },
    beddingChildExtraBed: { type: Number, required: false },
    beddigChildBedNo: { type: Number, required: false },
    beddingfoc: { type: Number, required: false },
});

const unitPriceTypeSchema = new Schema({
    unitPricetwin: { type: Number, required: false },
    unitPricedouble: { type: Number, required: false },
    unitPricesingle: { type: Number, required: false },
    unitPriceadultExtraBed: { type: Number, required: false },
    unitPricechildExtraBed: { type: Number, required: false },
    unitPricechildBedNo: { type: Number, required: false },
    unitPricefoc: { type: Number, required: false },
});
const grossPriceTypeSchema = new Schema({
    grossPricetwin: { type: Number, required: false },
    grossPricedouble: { type: Number, required: false },
    grossPricesingle: { type: Number, required: false },
    grossPriceadultExtraBed: { type: Number, required: false },
    grossPricechildExtraBed: { type: Number, required: false },
    grossPricechildBedNo: { type: Number, required: false },
    grossPricefoc: { type: Number, required: false },
});

const HotelSchema = new Schema({
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String, required: true },
    destination: { type: String, required: false},
    hotelName: { type: String, required: false },
    checkIn: { type: String, required: false },
    checkOut: { type: String, required: false },
    totalNight: { type: Number, required: false },
    checkOutTime: { type: String, required: false },
    checkInTime: { type: String, required: false },
    beddingType: { type: BeddingTypeSchema, required: false },
    unitPrice: { type: unitPriceTypeSchema, required: false },
    grossPrice: { type: grossPriceTypeSchema, required: false },
    totalRoom: { type: Number, required: false },
    totalAmount: { type: Number, required: false },
    paymentDueDate: { type: String, required: false },
    voucher: { type: String },
    remarks: { type: String, required: false },
    confirmationNo: { type: String, required: false },
    confirmationBy: { type: String, required: false },
    valueAddedTax: { type: String, required: false },
    status: { type: String, required: false },

},
{
    timestamps: true
});

module.exports = mongoose.model('Hotel', HotelSchema, 'hotels');


