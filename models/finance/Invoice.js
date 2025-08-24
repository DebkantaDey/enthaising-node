const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const InvoiceSchema = new Schema({
    branch: { type: String, required: false },
    bookingId: {
        type: Schema.Types.ObjectId,
        ref: "Booking",
        required: true,
      },
    invoiceId: { type: String, required: false },
    payment_type: { type: String, required: false },
    file: { type: String, required: false },
    clientName: { type: String, required: false },
    bank: { type: String, required: false },
    totalAmount: { type: Number, required: false },
    date: { type: Date, required: false },
    status: { type: String, enum: ["Paid", "Overdue", "Upcoming"],default: "Upcoming", required: true }
},

{ timestamps: true }

);

InvoiceSchema.index({ date: 1 });
InvoiceSchema.index({ branch: 1 });

module.exports = mongoose.model('Invoice', InvoiceSchema, 'invoice');
