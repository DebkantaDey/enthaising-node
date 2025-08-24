const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const miscSchema = new Schema({
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    branch: { type: String },
    product_id: { type: String },
    type: { type: String },
    remarks: { type: String, required: false },       
    totalPrice: { type: Number, required: false },
    image: { type: String }, 
    valueAddedTax: { type: Number, required: false }, 
}, {
    timestamps: true
});

module.exports = mongoose.model('Misc', miscSchema ,'misc');
