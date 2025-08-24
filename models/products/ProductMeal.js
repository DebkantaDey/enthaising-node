const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const mealProductSchema = new Schema({
    restaurantName: { type: String, required: true },
    supplier: { type: Schema.Types.ObjectId, ref: 'supplier', required: true  },
    restaurantAddress: { type: String, required: false },
    stateOrProvince: { type: String, required: true },
    country: { type: String, required: true },
    destinationCity: { type: String, required: true },
    pinCode: { type: String, required: true },
    phoneNo: { type: String, required: true },
    salesOfficePhoneNo: { type: String, required: false },
    salesMobileNo1: { type: String, required: false },
    salesMobileNo2: { type: String, required: false }
});

const mealContractPriceSchema = new Schema({
    meal: { type: String, required: false },
    netAdultPrice: { type: String, required: false },
    netchildPrice: { type: String, required: false },
    adultPrice: { type: String, required: false },
    childPrice: { type: String, required: false },
    vat: { type: String, required: false },
});

const mealContractSchema = new Schema({
    range: { type: String, required: false },
    validDate: { type: String, required: false },
    contractMealAndPrice: [{ type: mealContractPriceSchema, required: false }],
});

const MealSchema = new Schema({
    branch: { type: String, required: true },
    mealProducts: mealProductSchema,
    mealContract: { type: mealContractSchema },
    restaurantHighlites: { type: String },
    restaurantPhotos: [{ type: String, required: false }],
    aboutRestaurant: { type: String, required: false },
    internalRemark: { type: String, required: false },
    googleLocation:{type:mongoose.Schema.Types.Mixed, required:false},
    uploadMealPresentation: { type: String, required: false },
}, {
    timestamps: true,
});

const Meal = mongoose.model('ProcuctMeal', MealSchema, 'product_meals');

module.exports = Meal;
