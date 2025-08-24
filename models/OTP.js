const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const otpSchema = new Schema(
    {
        email: { type: String, required: true },
        otp: { type: String, required: true },
        otp_expiry: { type: Date, required: true },
    },

    { timestamps: true }

);

// Static method to create or update OTP
otpSchema.statics.createOrUpdate = async function (data) {
    try {
        const { email, otp, otp_expiry } = data;

        // Find existing OTP for the email
        const existingOTP = await this.findOne({ email });

        if (existingOTP) {
            // Update existing OTP
            existingOTP.otp = otp;
            existingOTP.otp_expiry = otp_expiry;
            return await existingOTP.save();
        } else {
            // Create new OTP
            return await this.create(data);
        }
    } catch (error) {
        throw error;
    }
};

module.exports = mongoose.model('OTP', otpSchema, 'OTP');
