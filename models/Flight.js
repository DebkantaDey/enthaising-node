
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FlightSchema = new Schema({

    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String, required: true },
    flight_number: { type: String, required: true },
    airport_code: { type: String, required: false },
    airport_name: { type: String, required: false },
    departure_city: { type: String, required: false },
    arrival_city: { type: String, required: false },
    arrival_date: { type: String, required: false },
    departure_date: { type: String, required: false },
    arrival_time: { type: String, required: false },
    departure_time: { type: String, required: false },
    flight_api_details: { type: String, required: false },
    adults: { type: Number, required: false },
    children: { type: Number, required: false },
    infants: { type: Number, required: false },
    tour_manager: { type: Number, required: false },
    total_pax: { type: Number, required: false }

}, {
    timestamps: true
});

module.exports = mongoose.model('Flight', FlightSchema, 'flights');
