const mongoose = require("mongoose");
const axios = require("axios");
const generateUniqueId = require("../CounterController");
const Costing = require("../../models/Costing");
const Booking = require("../../models/Booking");
const ProductTour = require("../../models/products/ProductTour");
const ProductTransport = require("../../models/products/ProductTransPort");
const ProductHotel = require("../../models/products/ProductHotel");
const ProductMeal = require("../../models/products/ProductMeal");
const sendResponse = require("../../utils/sendApiResponse");
const ProductMisc = require("../../models/products/ProductMisc");

const Misc = require("../../models/Misc");
const TransPort = require("../../models/TransPort");
const Tour = require("../../models/Tour");
const Meal = require("../../models/Meal");

const costing = async (req, res) => {
  try {
    const costings = await Costing.find()
      .populate("costings", "costingId")
      .exec();

    if (costings.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(
      res,
      costings,
      "Costings retrieved successfully"
    );
  } catch (error) {
    console.error("Error in costing:", error.message);
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const branchWiseCostings = async (req, res) => {
  const branch = req.params.branch;

  try {
    const costings = await Costing.aggregate([
      {
        $match: {
          branch: { $regex: `^${branch}$`, $options: "i" },
        },
      },
      {
        $lookup: {
          from: "agents",
          localField: "agentId",
          foreignField: "_id",
          pipeline: [{ $project: { name: 1, id: 1, address: 1 } }],
          as: "agentDetails",
        },
      },
      {
        $unwind: {
          path: "$agentDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $sort: {
          _id: -1,
        },
      },
    ]);

    const populatedCosting = await Costing.populate(costings, {
      path: "costings",
    });

    if (populatedCosting.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    const response = populatedCosting.map((data) =>
      sendResponse.replaceNullWithEmptyString(data)
    );
    return sendResponse.success(
      res,
      response,
      "Branch-wise costings retrieved successfully"
    );
  } catch (error) {
    console.error("Error in branchWiseCostings:", error.message);
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const destinationWiseData = async (req, res) => {
  const destination = req.params.destination;
  console.log("destination--", destination);

  // Convert the destination string into an array if multiple destination are coming
  // const destinations = destinationParam.split(',').map((dest) => dest.trim());

  try {
    const productTourData = await ProductTour.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          phone: 1,
          "tourContract.contractMealAndPrice": 1,
          "tourProducts.tourName": 1,
          "tourProducts.country": 1,
          "tourProducts.stateOrProvince": 1,
          "tourProducts.destinationCity": 1,
        },
      },
      {
        $addFields: {
          name: "$tourProducts.tourName",
          country: "$tourProducts.country",
          stateOrProvince: "$tourProducts.stateOrProvince",
          destinationCity: "$tourProducts.destinationCity",
        },
      },
      {
        $project: {
          // tourContract: 0,
          tourProducts: 0,
        },
      },
    ]);
    const productTransportData = await ProductTransport.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
        },
      },
      {
        $project: {
          _id: 1,
          transferName: 1,
          destination: 1,
          state: 1,
          country: 1,
          transportContractType: 1,
        },
      },
      {
        $addFields: {
          name: "$transferName",
        },
      },
      {
        $project: {
          transferName: 0,
        },
      },
    ]);
    const productHotelData = await ProductHotel.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
        },
      },
      {
        $project: {
          _id: 1,
          enthPrice: 1,
          destination: 1,
          state: 1,
          country: 1,
          "hotel_details.hotel_name": 1,
        },
      },
      {
        $addFields: {
          name: "$hotel_details.hotel_name",
        },
      },
      {
        $project: {
          hotel_details: 0,
        },
      },
    ]);
    const productMealData = await ProductMeal.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
        },
      },
      {
        $project: {
          _id: 1,
          destination: 1,
          state: 1,
          country: 1,
          mealContract: 1,
          "mealProducts.restaurantName": 1,
          "mealProducts.stateOrProvince": 1,
        },
      },
      {
        $addFields: {
          name: "$mealProducts.restaurantName",
          state: "$mealProducts.stateOrProvince",
          // adultPrice: {
          //   $arrayElemAt: ["$mealContract.contractMealAndPrice.adultPrice", 0],
          // },
          // childPrice: {
          //   $arrayElemAt: ["$mealContract.contractMealAndPrice.childPrice", 0],
          // },
          // netAdultPrice: {
          //   $arrayElemAt: [
          //     "$mealContract.contractMealAndPrice.netAdultPrice",
          //     0,
          //   ],
          // },
          // netchildPrice: {
          //   $arrayElemAt: [
          //     "$mealContract.contractMealAndPrice.netchildPrice",
          //     0,
          //   ],
          // },
          // vat: { $arrayElemAt: ["$mealContract.contractMealAndPrice.vat", 0] },
        },
      },
      {
        $project: {
          mealProducts: 0,
        },
      },
    ]);
    const productMiscDataWater = await ProductMisc.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
          category: { $in: ["Water"] },
        },
      },
      {
        $project: {
          _id: 1,
          category: 1,
          price: 1,
          remarks: 1,
        },
      },
    ]);
    const productMiscDataInsurance = await ProductMisc.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
          category: { $in: ["Insurance"] },
        },
      },
      {
        $project: {
          _id: 1,
          category: 1,
          price: 1,
          remarks: 1,
        },
      },
    ]);
    const productMiscDataATTA = await ProductMisc.aggregate([
      {
        $match: {
          branch: { $in: [destination] },
          category: { $in: ["ATTA"] },
        },
      },
      {
        $project: {
          _id: 1,
          category: 1,
          price: 1,
          remarks: 1,
        },
      },
    ]);

    const mergedData = [
      {
        productTours: productTourData,
        productTransports: productTransportData,
        productHotels: productHotelData,
        productMeal: productMealData,
        productMiscWater: productMiscDataWater,
        productMiscInsurance: productMiscDataInsurance,
        productMiscATTA: productMiscDataATTA,
      },
    ];

    if (mergedData.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    const response = mergedData.map((data) =>
      sendResponse.replaceNullWithEmptyString(data)
    );
    return sendResponse.success(
      res,
      response,
      "Destination-wise products retrieved successfully"
    );
  } catch (error) {
    console.error("Error in Destination-wise products:", error.message);
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const findCosting = async (req, res) => {
  const id = req.params.id;
  console.log("id-findCosting-", id);

  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid ID format");
    }

    const objectId = new mongoose.Types.ObjectId(id);
    console.log("objectId--", id);

    const costings = await Costing.aggregate([
      { $match: { _id: objectId } },
      {
        $lookup: {
          from: "costing_tables",
          localField: "_id",
          foreignField: "costing_objectId",
          as: "costings",
        },
      },
    ]);

    // const finalResponse = {
    //   ...costings,
    //   costing: costings[costings?.destinations],
    // }

    if (costings.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }
    const response = costings.map((data) =>
      sendResponse.replaceNullWithEmptyString(data)
    );
    return sendResponse.success(
      res,
      response,
      "Costing retrieved successfully"
    );
  } catch (error) {
    console.error("Error in findCosting:", error.message);
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const addCosting = async (req, res) => {
  const {
    branch,
    agentId,
    start_date,
    end_date,
    noOfAdults,
    noOfChildren,
    noOfInfant,
    noOfDays,
    noOfNights,
    noOfGuides,
    costings,
    lastModified,
    costing_type,
    status,
    // destinations,
  } = req.body;

  try {
    // const randomId = "COS" + Math.floor(10000 + Math.random() * 90000);
    const uniqueId = await generateUniqueId("COS", 5);

    const newCosting = new Costing({
      costingId: uniqueId,
      branch,
      agentId,
      isConvertToBooking: false,
      start_date,
      end_date,
      noOfAdults,
      noOfChildren,
      noOfInfant,
      noOfDays,
      noOfNights,
      noOfGuides,
      costings,
      lastModified,
      costing_type,
      status,
      // destinations: destinations,
    });

    console.log("newCosting--", newCosting);

    const costing = await newCosting.save();

    if (!costing) {
      return sendResponse.error(res, costing, "Failed to add costing");
    }

    return sendResponse.created(res, costing, "Costing created successfully");
  } catch (error) {
    console.error("Error adding costing:", error.message);
    return sendResponse.error(res, error.message, "Failed to add costing");
  }
};

const updateCosting = async (req, res) => {
  const costingId = req.params.id;
  const {
    branch,
    agentId,
    start_date,
    end_date,
    noOfAdults,
    noOfChildren,
    noOfInfant,
    noOfDays,
    noOfNights,
    noOfGuides,
    lastModified,
    costing_type,
    status,
  } = req.body;

  try {
    const existingCosting = await Costing.findById(costingId).populate(
      "costings"
    );
    if (!existingCosting) {
      return sendResponse.error(res, null, "Costing not found");
    }

    // Prepare fields to update
    const fieldsToUpdate = {
      branch,
      agentId,
      start_date,
      end_date,
      noOfAdults,
      noOfChildren,
      noOfInfant,
      noOfDays,
      noOfNights,
      noOfGuides,
      lastModified,
      costing_type,
      status,
    };

    const updatedCosting = await Costing.findByIdAndUpdate(
      costingId,
      fieldsToUpdate,
      { new: true }
    );

    if (!updatedCosting) {
      return sendResponse.error(res, null, "Failed to update costing");
    }

    // Send success response
    return sendResponse.success(
      res,
      updatedCosting,
      "Costing updated successfully"
    );
  } catch (error) {
    console.error("Error updating costing:", error.message);
    return sendResponse.error(res, error.message, "Failed to update costing 2");
  }
};

const deleteCosting = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await Costing.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, "", "Costing Deleted Successfully");
    } else {
      return sendResponse.error(res, "", "Costing not found");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Delete");
  }
};

const costingConvertToBooking = async (req, res) => {
  const costingId = req.params.id;

  try {
    const existingCosting = await Costing.findById(costingId).populate(
      "costings"
    );

    if (!existingCosting) {
      return sendResponse.error(res, null, "Costing not found");
    }

    // check status 'Approved' and create a new booking
    // if (existingCosting?.isConvertToBooking) {
    //   return sendResponse.error(
    //     res,
    //     "Already Converted",
    //     "This Costing Already Converted Into Booking"
    //   );
    // }
    if (existingCosting?.status == "Pending" || existingCosting?.status == "Rejected") {
      return sendResponse.error(
        res,
        [existingCosting,"Status Issue"],
        "Costing status should be 'Approved' for convert into booking"
      );
    }

    const confirmedCostingTable = existingCosting.costings.find(
      (costingTable) => costingTable.status === "Approved"
    );

    if (!confirmedCostingTable) {
      return sendResponse.error(
        res,
        "Not confirmed",
        "No confirmed costing table found for this costing"
      );
    }

    // const randomId = "BK" + Math.floor(10000 + Math.random() * 90000);
    const uniqueId = await generateUniqueId("BOK", 5);

    // Create the n`ew booking
    const newBooking = new Booking({
      bookingId: uniqueId,
      branch: existingCosting.branch,
      costingId: existingCosting.costingId,
      costing_objectId: existingCosting._id,
      costingTableID: confirmedCostingTable._id, // Save only the confirmed costing table ID
      agentID: existingCosting.agentId,
      agentName: "",
      agentPhoneNo: "",
      agentHandlingPerson: "",
      clientName: "",
      clientPhoneNo: "",
      tourManagerPhoneNo: "",
      noOfTourManager: "",
      destination: "",
      noOfAdults: existingCosting.noOfAdults,
      noOfChildren: existingCosting.noOfChildren,
      noOfInfant: existingCosting.noOfInfant,
      noOfDays: existingCosting.noOfDays,
      noOfNights: existingCosting.noOfNights,
      noOfGuides: existingCosting.noOfGuides || "",
      arrivalDate: existingCosting.start_date || "",
      departureDate: existingCosting.end_date || "",
      departureDate: "",
      status: "New", // Default status for new bookings
    });

    // console.log('newBooking---', newBooking);

    const booked = await newBooking.save();
    if (!booked) {
      return sendResponse.error(res, "", "Failed to Add Booking");
    }

    // const isConverted = await Costing.updateOne(
    //   { _id: existingCosting?._id },
    //   { $set: { isConvertToBooking: true } }
    // );

    // // Send success response
    // return sendResponse.success(
    //   res,
    //   {newBooking, isConverted},
    //   "Successfully Costing Converted into Booking"
    // );


    const branch = existingCosting?.branch;
    const bookingId = newBooking?._id;
    // const bookingId = "6790a39fbafdf3ca7e1ec710";

    const guideData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.guide)
      : [];
    const miscData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.misc)
      : [];
    const miscWaterData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.water)
      : [];
    const transportsData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.vehicle)
      : [];
    const toursData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.tour)
      : [];
    const mealsData = Array.isArray(confirmedCostingTable?.destinations)
      ? confirmedCostingTable?.destinations.map((detail) => detail?.meal)
      : [];
    const miscATTAData = confirmedCostingTable?.atta;
    const miscInsuranceData = confirmedCostingTable?.insurance;

    var miscDetailLists = [];
    var transportsLists = [];
    var toursLists = [];
    var hotelsLists = [];
    var mealsLists = [];

    if (miscData.length > 0) {
      miscData.map((item) => {
        miscDetailLists.push({
          bookingId: bookingId,
          branch: branch,
          product_id: "",
          type: "Other",
          remarks: item?.remarks || "",
          totalPrice: item?.no_of || "",
          image: "",
          valueAddedTax: "",
        });

      })
    }
    if (miscWaterData.length > 0) {
      miscData.map((item) => {
        miscDetailLists.push({
          bookingId: bookingId,
          branch: branch,
          product_id: "",
          type: "Water",
          remarks: item?.remarks || "",
          totalPrice: item?.no_of || "",
          image: "",
          valueAddedTax: "",
        });
      })
    }
    if (miscATTAData) {
      miscDetailLists.push({
        bookingId: bookingId,
        branch: branch,
        type: "ATTA",
        product_id: miscATTAData?._id || "",
        remarks: miscATTAData?.remarks || "",
        totalPrice: miscATTAData?.price || "",
        image: "",
        valueAddedTax: "",
      });
    }
    if (miscInsuranceData) {
      miscDetailLists.push({
        bookingId: bookingId,
        branch: branch,
        type: "Insurance",
        product_id: "",
        remarks: miscInsuranceData?.remarks || "",
        totalPrice: miscInsuranceData?.no_of || "",
        image: "",
        valueAddedTax: "",
      });
    }

    if (transportsData.length > 0) {
      transportsData.map((item) => {
        transportsLists.push({
          bookingId: bookingId,
          branch: branch,
          product_id: item?._id || "",
          destination: item?.vehicle_name || "",
        });
      });
    }
    if (toursData.length > 0) {
      toursData.map((item) => {
        item.map((tour) => {
          if(tour?._id){
            toursLists.push({
              bookingId: bookingId,
              branch: branch,
              product_id: new mongoose.Types.ObjectId(tour?._id) || "",
              tourName: tour?.tour_name || "",
            });
          }
        });
      });
    }
    if (mealsData.length > 0) {
      mealsData.map((item) => {
        item.map((meal) => {
          if(meal?._id){
            mealsLists.push({
              bookingId: bookingId,
              branch: branch,
              product_id: new mongoose.Types.ObjectId(meal?._id) || "",
              restaurant: meal?.meal_destination || "",
              meals: meal?.selected_meals?.length
                ? meal?.selected_meals[0]?.Name
                : "" || "",
            });
          }
        });
      });
    }
    miscInsertedProducts = await Misc.insertMany(miscDetailLists);
    transportInsertedProducts = await TransPort.insertMany(transportsLists);
    tourInsertedProducts = await Tour.insertMany(toursLists);
    mealInsertedProducts = await Meal.insertMany(mealsLists);
    // return sendResponse.success(
    //   res,
    //   // { existingCosting, miscDetailLists, transportsData, transportsLists, toursData, toursLists, mealsData, mealsLists, miscInsertedProducts, transportInsertedProducts, tourInsertedProducts, mealInsertedProducts },
    //   {
    //     existingCosting,
    //     miscDetailLists,
    //     transportsData,
    //     transportsLists,
    //     toursData,
    //     toursLists,
    //     mealsData,
    //     mealsLists,
    //     mealInsertedProducts,
    //     tourInsertedProducts
    //   },
    //   "Failed to Add Booking"
    // );


    const isConverted = await Costing.updateOne(
      // { _id: "67c9c4afeae180046e97ef96" },
      { _id: existingCosting?._id },
      { $set: { isConvertToBooking: true } }
    );

    if ((isConverted?.acknowledged || !isConverted?.acknowledged) && isConverted?.modifiedCount === 0 && isConverted?.matchedCount === 0) {
      return sendResponse.error(res, "", "Failed to update costing status");
    }


    // Send success response
    return sendResponse.success(
      res,
      {
        newBooking,
        isConverted
        // existingCosting,
        // miscDetailLists,
        // transportsData,
        // transportsLists,
        // toursData,
        // toursLists,
        // mealsData,
        // mealsLists,
        // mealInsertedProducts,
        // tourInsertedProducts
      },
      "Successfully Costing Converted into Booking"
    );
  } catch (error) {
    console.error("Error convert to booking:", error.message);
    if (error.message.includes("duplicate key error collection")) {
      return sendResponse.error(
        res,
        error,
        "This Costing Already Converted Into Booking"
      );
    } else {
      return sendResponse.error(
        res,
        error,
        "Failed to convert costing to booking"
      );
    }
  }
};

const checkCosting = async (req, res) => {
  const { bookingId } = req.body;
  console.log("bookingId from checkCosting", bookingId)
  try {
    const costing = await Booking.findOne({ bookingId: bookingId });
    if (costing) {
      console.log("Costing Id Exist")
      return sendResponse.success(res, true, "Costing Id Exist");
    } else {
      console.log("Costing Id notFound")
      return sendResponse.error(res, false, "Costing Id notFound");
    }
  } catch (error) {
    console.log("Error in checkCosting", error)
    return sendResponse.error(res, error, "something went wrong");
  }
};

module.exports = {
  costing,
  checkCosting,
  branchWiseCostings,
  destinationWiseData,
  addCosting,
  findCosting,
  updateCosting,
  deleteCosting,
  costingConvertToBooking,
};
