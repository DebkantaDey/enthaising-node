const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const PaymentSchema = new Schema(
  {
    branch: { type: String, required: false },
    bookingId: { type: String, required: false },
    invoice_id: {
      type: Schema.Types.ObjectId,
      ref: "Invoice",
      required: false,
    },
    payment_id: { type: String, required: false },
    customer_name: { type: String, required: false },
    pay_from: { type: String, required: false },
    travelers: { type: Number, required: false },
    bank: { type: String, required: false },
    totalAmount: { type: Number, required: false },
    date: { type: Date, required: false },
    file: { type: String, required: false },
    status: { type: String, enum: ["Pending", "Received"],default: "Pending", required: true },
  },

  { timestamps: true }
);

PaymentSchema.index({ branch: 1 });
PaymentSchema.index({ date: 1 });
PaymentSchema.index({ status: 1 });


module.exports = mongoose.model("Payment", PaymentSchema, "payments");
