const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const hotelDetailsSchema = new Schema({
    property_id: { type: String, required: true },
    des_id: { type: String, required: false },
    hotel_name: { type: String, required: false },
    hotel_description: { type: String, required: false },
    hotel_rating: { type: String, required: false },
    hotel_address: { type: String, required: false },
    hotel_state: { type: String, required: false },
    hotel_country: { type: String, required: false },
    hotel_pincode: { type: String, required: false },
    hotel_checkin_time: { type: String, required: false },
    hotel_checkout_time: { type: String, required: false },
    hotel_adult_price: { type: String, required: false },
    hotel_child_price: { type: String, required: false },
    propertyImages: { type: String, required: false },
});


const enthaiseeingPriceTypeSchema = new Schema({
    enthPricetype: { type: String, required: false },
    enthPricetwin: { type: Number, required: false },
    enthPricedouble: { type: Number, required: false },
    enthPricesingle: { type: Number, required: false },
    enthPriceadultExtraBed: { type: Number, required: false },
    enthPricechildExtraBed: { type: Number, required: false },
    enthPricechildBedNo: { type: Number, required: false },
    enthPricefoc: { type: Number, required: false },
});

const HotelSchema = new Schema({
    branch: { type: String, required: true },
    destination: { type: String, required: false },
    // checkIn: { type: String, required: false },
    // checkOut: { type: String, required: false },
    // totalNight: { type: Number, required: false },
    // checkOutTime: { type: String, required: false },
    // checkInTime: { type: String, required: false },
    // unitPrice: { type: Number, required: false },
    // grossPrice: { type: Number, required: false },
    // totalRoom: { type: Number, required: false },
    // totalAmount: { type: Number, required: false },
    // paymentDueDate: { type: String, required: false },
    // voucher: { type: String },
    remarks: { type: String, required: false },

    country: { type: String, required: false },
    state: { type: String, required: false },
    hotel_details: { type: hotelDetailsSchema, required: false },
    enthPrice: [{ type: enthaiseeingPriceTypeSchema, required: false }],
}, {
    timestamps: true
});

module.exports = mongoose.model('ProductHotel', HotelSchema, 'product_hotels');

//     hotel_details: { type: hotelDetailsSchema, required: false },
// branch: { type: String, required: true },