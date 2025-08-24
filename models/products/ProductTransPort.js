const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const rangeSchema = new Schema({
    from: { type: String },
    validTill: { type: String },
    fromTime: { type: String },
    toTime: { type: String },
});

const TransportContractPrice = new Schema({
    sector: { type: String, required: false },
    vehicleType: { type: String, required: false }, 
    vehicleName: { type: String, required: false },
    maxPax: { type: String, required: false },
    netVehiclePrice: { type: String, required: false },
    vehiclePrice: { type: String, required: false },
    VATIncluded: { type: String, required: false }
});

const TransportContract = new Schema({
    range: { type: rangeSchema },
    price_details: [{ type: TransportContractPrice }],
});

const TransPort = new Schema({
    branch: { type: String },
    transferName:{type:String},
    supplier: { type: String },
    supplierAddress: { type: String },
    destination: { type: String },
    state: { type: String },
    country: { type: String },
    pincode: { type: String },
    phoneNo: { type: String },
    salesofficePhoneNo: { type: String },
    salesOneMobileNo: { type: String },
    transportContractType: { type: TransportContract, required: false },
    transPortHighlits: { type: String }, 
    aboutTransport: { type: String },
    internalRemark: { type: String },
    status:{type:String}
}, 
{
    timestamps: true
}
);

module.exports = mongoose.model('ProductTransPort', TransPort, 'product_transports');
