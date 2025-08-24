
const Meal = require('../models/Meal');
const { validateMeal } = require('../validator/mealValidation')
const sendResponse = require('../utils/sendApiResponse');

const Booking =require('../models/Booking');

const meals = async (req, res) => {
    try {

        const meals = await Meal.find();
        const response = meals.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()))
        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error)
    }
}

const findMeal = async (req, res) => {
    try {
        const Id = req.params.id;
        const meal = await Meal.findById(Id);

        if (!meal) return sendResponse.error(res, '', 'Meals Not found')

        const response = sendResponse.replaceNullWithEmptyString(meal.toObject());
        return sendResponse.success(res, response);
    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong')
    }
}

const addMeal = async (req, res) => {
  let {
      bookingId,
      branch,
      mealsNumber,
      meals,
      date,
      hotel_details,
      transfer,
      pickUpTime,

      restaurant,
      valueAddedTax_1,
      valueAddedTax_2,
      total_no_of_pax,
      total_amount_1,
      total_amount_2,
      payment_due_date,
      voucher,
      remarks,
      status,

      paxType,
      unit_Price,
      gross_Price,
      vehicle_details
  } = req.body;

  try {
      // Check if the provided bookingId (Booking ID) exists
      const findBooking = await Booking.findById(bookingId);
      if (!findBooking) {
          return sendResponse.error(res, '', 'Booking ID Not Found');
      }

          if (typeof paxType === 'string') {
            paxType = JSON.parse(paxType);
        }
          if (typeof unit_Price === 'string') {
            unit_Price = JSON.parse(unit_Price);
        }
          if (typeof gross_Price === 'string') {
            gross_Price = JSON.parse(gross_Price);
        }
          if (typeof vehicle_details === 'string') {
            vehicle_details = JSON.parse(vehicle_details);
        }

              const addNewMeal = new Meal({
                  bookingId: bookingId || undefined,
                  branch: branch || undefined,
                  mealsNumber: mealsNumber || undefined,
                  meals: meals || undefined,
                  date: date || undefined,
                  hotel_details: hotel_details || undefined,
                  transfer: transfer || undefined,
                  pickUpTime: pickUpTime || undefined,

                  restaurant: restaurant || undefined,
                  valueAddedTax_1: valueAddedTax_1 || undefined,
                  valueAddedTax_2: valueAddedTax_2 || undefined,
                  total_no_of_pax: total_no_of_pax || undefined,
                  total_amount_1: total_amount_1 || undefined,
                  total_amount_2: total_amount_2 || undefined,
                  payment_due_date: payment_due_date || undefined,
                  voucher: voucher || undefined,
                  remarks: remarks || undefined,
                  status: status || undefined,

                  paxType: paxType,
                  unit_Price: unit_Price,
                  gross_Price: gross_Price,
                  vehicle_details: vehicle_details
              })

              const response = await addNewMeal.save();
    //   const savedMeals = await Promise.all(mealPromises);
      if(!response){
          return sendResponse.error(res, '', 'Failed to Add Meals');
      }

    //   return sendResponse.created(res, savedMeals.flat(), 'Meals Added Successfully');
      return sendResponse.created(res, response, 'Meals Added Successfully');
  } catch (error) {
      return sendResponse.error(res, error.message, 'Failed to Add Meals');
  }
};

 const deleteMeal = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Meal.findByIdAndDelete(Id);

        if (result) {

            return sendResponse.success(res, '', 'Meal deleted successfully');
       
        } else 
        {
            return sendResponse.error(res, '', 'Meal not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    meals,
    findMeal,
    addMeal,
    deleteMeal
}