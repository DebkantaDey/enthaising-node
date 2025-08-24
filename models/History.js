 const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const changeDetailSchema = new Schema({
    field: { type: String, required: true },
    oldValue: { type: Schema.Types.Mixed, required: true },
    newValue: { type: Schema.Types.Mixed, required: true }
});

const HistorySchema = new Schema({
    documentId: { type: Schema.Types.ObjectId, required: true },
    collectionName: { type: String, required: true }, 
    changes: [changeDetailSchema],
    modifiedBy: { type: String, required: true }, 
}, {
    timestamps: true
});


module.exports = mongoose.model('History', HistorySchema, 'histories');
