const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SupportReplySchema = new Schema({
    senderEmail: { type: String, required: true },
    message: { type: String, required: true },
    attachment: { type: String }, 
    messageFrom: { type: String, required: true},
    name: { type: String, required: true },
}, {
    timestamps: true
});

const UserDetailsSchema = new Schema({
    // name: { type: String, required: true },
    email: { type: String, required: true },
    // phone: { type: Number, required: false},
    // subject: { type: String, required: true},
    description: { type: String, required: true},
    attachment: { type: String },
    address: { type: String, required: false},
    //ticketCreater: { type: String, required: true },

}, {timestamps: true})     

const SupportSchema = new Schema({
    ticketId: { type: String, required: true, unqiue:true},
    branch: { type: String, required: false},
    replies: [SupportReplySchema], 
    userDetails: { type: UserDetailsSchema, required: false },
    //status: { type: String, required: true },
    adminResponse: { type: String, required: false },
}, {
    timestamps: true
});

module.exports = mongoose.model('Support', SupportSchema, 'supports');
