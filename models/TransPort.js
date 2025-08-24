const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const paxTypeSchema = new Schema({
    paxTypeAdult: { type: Number, required: false, default: "" },
    paxTypeChildren: { type: Number, required: false, default: "" },
    paxTypeInfant: { type: Number, required: false, default: "" },
    paxTypeTransPortLeader: { type: Number, required: false, default: "" },
    paxTypeGuide: { type: Number, required: false, default: "" }
});

const TransPort = new Schema({
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String, required: false, default: "" },
    product_id: { type: Schema.Types.ObjectId, ref: 'ProductTransPort', required: true },
    transport_type: { type: String, required: false, default: "" },
    destination: { type: String, required: false, default: "" },
    transport: { type: String, required: false, default: "" },
    supplier: { type: String, required: false, default: "" },

    date: { type: String, required: false, default: "" },
    flightNo: { type: Number, required: false, default: "" },
    arrivalTime: { type: String, required: false, default: "" },
    departureTime: { type: String, required: false, default: "" },
    arrivalDate: { type: String, default: "" },
    pickupTime: { type: String, default: "" },
    dropTime: { type: String, default: "" },

    pickup: { type: String, default: "" },
    drop: { type: String, default: "" },
    vehicleType: { type: String, required: false, default: "" },
    totalVehicle: { type: Number, required: false, default: "" },
    vehicleNo: { type: String, required: false, default: "" },
    noOfNights:{type:Number, default: ""},
    noOfDay:{type:Number, default: ""},
    guideName: { type: String, default: "" },
    noOfGuide: { type: String, default: "" },
    guideContactNo: { type: String, default: "" },
    totalHours: { type: String, default: "" },
    extraHours: { type: String, default: "" },

    airportRepName: { type: String, default: "" },
    airportRepNo: { type: String, default: "" },
    
    // paxType: { type: paxTypeSchema, required: false, default: "" },
    firstRemarks: { type: String, required: false, default: "" },
    ratePerVehicle: { type: String, default: "" },
    tax: { type: String, required: false, default: "" },
    totalAmount: { type: Number, required: false, default: "" },
    ratePerVehicleforEightHours:{type:Number, default: ""},
    ratePerExtraHour:{type:Number, default: ""},
    ratePerVehiclePerDay:{type:Number, default: ""},
    RatePerDriverPerDay:{type:Number, default: ""},
    secondRemarks: { type: String, required: false, default: "" },



    
    adult: { type: String, required: false, default: "" },
    children: { type: String, required: false, default: "" },
    infant: { type: String, required: false, default: "" },
    tour_leader: { type: String, required: false, default: "" },
    voucher: { type: String, required: false, default: "" },
    
    booking_status: { type: String, required: false, default: "" },


}, 

{
    timestamps: true
}

);




module.exports = mongoose.model('TransPort', TransPort, 'transports');
