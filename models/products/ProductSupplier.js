const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const supplierSchema = new Schema({

    branch: { type: String, required: true },
    name: { type: String, required:true },
    email: { type: String, required:true },
    phone: { type: String, required:true },
    companyName: { type: String, required:false },
    fax: { type: String, required:false },
    nationality: { type: String, required:false },
    address: { type: String, required:false },
    state: { type: String, required:false },
    city: { type: String, required:false },
    zip: { type: String, required:false },
    vat: { type: String, required:false }

},
    { timestamps: true }

);

module.exports = mongoose.model('ProductSupplier', supplierSchema, 'supplier');
