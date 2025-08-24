const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const resetTokenSchema = new Schema({

    email:{type:String,rerquired:true},
    token: { type: String, required: true },

},

{ timestamps: true }

);

module.exports = mongoose.model('ResetToken', resetTokenSchema, 'reset_tokens');
