
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: false },
        phone: { type: String, unique: true, required: true },
        role: { type: Number, required: true },
        status :{type: String}
    },

    { timestamps: true }

);


module.exports = mongoose.model('User', userSchema, 'users');
