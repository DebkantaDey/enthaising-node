const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EventSchema = new Schema({
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String, required: false },
    date: { type: String, required: false },
    itemName: { type: String, required: false },
    noOfItems: { type: Number, required: false },
    unitPrice: { type: Number, required: false },
    totalPrice: { type: Number, required: false }, 
    tax: { type: String, required: false },
    valueTax: { type: String, required: false },
    totalAmount: { type: Number, required: false },  
    remarks: { type: String, required: false },

},
{
    timestamps: true
});

module.exports = mongoose.model('Event', EventSchema, 'events');

