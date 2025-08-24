const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userIds = new Schema({
    userId: { type: Schema.Types.ObjectId, required: true },

});

const notificationSchema = new Schema({
    invoiceId: { type: Schema.Types.ObjectId, ref: 'Invoice', required: true },
    branch: { type: String,required:true },
    read_by:[userIds],
    message: { type: String }

},
    { timestamps: true }

);


module.exports = mongoose.model('Notification', notificationSchema, 'notifications');
