const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const backOfficeSchema = new Schema({

    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    branch: { type: String, required: true },
    image: { type: String },

},
    { timestamps: true }

);

module.exports = mongoose.model('BackOffice', backOfficeSchema, 'backoffices');
