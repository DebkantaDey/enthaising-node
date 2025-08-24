
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FlightSchema = new Schema({

    branch: { type: String, required: false },
    flightNumber: { type: String, required: false },
    airportCode:{type:String, required:false},
    airportName:{type:String, required:false},
    adults: { type: Number, required: false },
    children: { type: Number, required: false },
    infants: { type: Number, required: false },
    tourManager: { type: Number, required: false },
    totalPax: { type: Number, required: false }

}, {
    timestamps: false
});

module.exports = mongoose.model('ProductFlight', FlightSchema, 'product_flights');
