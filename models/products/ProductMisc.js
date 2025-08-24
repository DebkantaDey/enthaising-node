const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const miscSchema = new Schema({
    branch: { type: String },
    name: { type: String, required: false },     
    category: { type: String, required: false },     
    customers: { type: String, required: false },     
    travelers: { type: String, required: false },     
    meal: { type: String, required: false },     
    price: { type: String, required: false },   
    tourCity: { type: String, required: false }, 
    remarks: { type: String, required: false },     
    date: { type: String, required: false },     
    status: { type: String, required: false },     
}, {
    timestamps: true
});

module.exports = mongoose.model('ProductMisc', miscSchema, 'product_misc');
 