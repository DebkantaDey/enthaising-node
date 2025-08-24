const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BookingSchema = new Schema({    
    bookingId: { type: String, required: true, unique:true },
    costing_objectId: { type: Schema.Types.ObjectId, ref: 'Costing', required: false },
    costingId: { type: String, required: false },
    costingTableID: { type: Schema.Types.ObjectId, ref: 'CostingTable' },
    branch: { type: String, required: false },
    
    agentID: { type: Schema.Types.ObjectId, ref: 'User', required: false },
    agentName: { type: String, required: false },
    agentPhoneNo: { type: Number, required: false },
    agentHandlingPerson: { type: String, required: false },
    clientName: { type: String, required: false },
    clientPhoneNo: { type: Number },
    tourManagerPhoneNo: { type: Number },
    noOfTourManager: { type: Number },

    destination: { type: String, required: false },

    noOfAdults: { type: Number, required: false },
    noOfChildren: { type: Number, required: false },
    noOfInfant: { type: Number, required: false },
    noOfDays: { type: Number, required: false },
    noOfNights: { type: Number, required: false },

    noOfGuides: { type: Number, required: false },
    arrivalDate: { type: Date, required: false },
    departureDate: { type: Date, required: false },
    status: { type: String }, 
   
}, 
{
    timestamps: true
});

// BookingSchema.index({ branch: 1 });
// BookingSchema.index({ arrivalDate: 1 });
// BookingSchema.index({ status: 1 });

module.exports = mongoose.model('Booking', BookingSchema, 'bookings');
