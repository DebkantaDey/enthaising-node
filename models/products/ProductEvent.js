const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EventSchema = new Schema({
    branch: { type: String },
    date: { type: String },
    ItemName: { type: String },
    noOfItem: { type: Number },
    unitPrice: { type: Number },
    totalPrice: { type: Number },
    tax: { type: String },
    totalAmount: { type: Number },
    remarks: { type: String },

},
    {
        timestamps: true
    });

module.exports = mongoose.model('ProductEvent', EventSchema, 'product_events');
