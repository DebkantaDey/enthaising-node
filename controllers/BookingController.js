const axios = require("axios");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");
const sendResponse = require("../utils/sendApiResponse");
const history = require("../utils/history");
const generateUniqueId = require('./CounterController');

const booking = async (req, res) => {
  try {
    const costings = await Booking.aggregate([
      {
        $lookup: {
          from: "flights",
          localField: "_id",
          foreignField: "bookingId",
          as: "flights",
        },
      },
      {
        $lookup: {
          from: "hotels",
          localField: "_id",
          foreignField: "bookingId",
          as: "hotels",
        },
      },
      {
        $lookup: {
          from: "tours",
          localField: "_id",
          foreignField: "bookingId",
          as: "tours",
        },
      },
      {
        $lookup: {
          from: "transports",
          localField: "_id",
          foreignField: "bookingId",
          as: "transports",
        },
      },
      {
        $lookup: {
          from: "meal",
          localField: "_id",
          foreignField: "bookingId",
          as: "meals",
        },
      },
      {
        $lookup: {
          from: "guides",
          localField: "_id",
          foreignField: "bookingId",
          as: "guides",
        },
      },
      {
        $lookup: {
          from: "misc",
          localField: "_id",
          foreignField: "bookingId",
          as: "misc",
        },
      },
      {
        $lookup: {
          from: "events",
          localField: "_id",
          foreignField: "bookingId",
          as: "events",
        },
      },
      {
        $project: {
          costingDetails: "$$ROOT", // Use $$ROOT to preserve the entire document
        },
      },
    ]);

    if (costings.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, costings);
  } catch (error) {
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const branchWiseBookings = async (req, res) => {
  const branch = req.params.branch;

  try {
    const costings = await Booking.aggregate([
      // Match documents for the specified branch
      {
        $match: {
          branch: { $regex: `^${branch}$`, $options: "i" },
        },
      },
      // Lookup related documents
      {
        $lookup: {
          from: "costings",
          localField: "costing_objectId",
          foreignField: "_id",
          as: "costingDetails",
        },
      },
      {
        $lookup: {
          from: "costing_tables",
          localField: "costingTableID",
          foreignField: "_id",
          pipeline: [
            { $project: { total_net_rate: 1, id: 1, destinations: 1 } },
          ],
          as: "costingTable_Details",
        },
      },
      {
        $unwind: {
          path: "$costingTable_Details",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "agents",
          localField: "agentID",
          foreignField: "_id",
          pipeline: [{ $project: { name: 1, id: 1 } }],
          as: "agent_details",
        },
      },
      {
        $unwind: {
          path: "$agent_details",
          preserveNullAndEmptyArrays: true,
        },
      },
      // { $lookup: { from: 'hotels', localField: '_id', foreignField: 'bookingId', as: 'hotels' } },
      // { $lookup: { from: 'tours', localField: '_id', foreignField: 'bookingId', as: 'tours' } },
      // { $lookup: { from: 'transports', localField: '_id', foreignField: 'bookingId', as: 'transports' } },
      // { $lookup: { from: 'meal', localField: '_id', foreignField: 'bookingId', as: 'meals' } },
      // { $lookup: { from: 'guides', localField: '_id', foreignField: 'bookingId', as: 'guides' } },
      // { $lookup: { from: 'misc', localField: '_id', foreignField: 'bookingId', as: 'misc' } },
      // { $lookup: { from: 'events', localField: '_id', foreignField: 'bookingId', as: 'events' } },
      // Preserve the entire document with all related arrays intact
      // {
      //   $project: {
      //     costingDetails: '$$ROOT',
      //   }
      // }
    ]);

    if (costings.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    const response = costings.map((data) =>
      sendResponse.replaceNullWithEmptyString(data)
    );
    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const findBooking = async (req, res) => {
  const Id = req.params.id;

  console.log("id-findBooking-", Id);

  try {
    if (!mongoose.Types.ObjectId.isValid(Id)) {
      throw new Error("Invalid ID format");
    }

    const objectId = new mongoose.Types.ObjectId(Id);

    const costings = await Booking.aggregate([
      { $match: { _id: objectId } },

      {
        $lookup: {
          from: "flights",
          localField: "_id",
          foreignField: "bookingId",
          as: "flights",
        },
      },
      {
        $lookup: {
          from: "hotels",
          localField: "_id",
          foreignField: "bookingId",
          as: "hotels",
        },
      },
      {
        $lookup: {
          from: "tours",
          localField: "_id",
          foreignField: "bookingId",
          as: "tours",
        },
      },
      {
        $lookup: {
          from: "transports",
          localField: "_id",
          foreignField: "bookingId",
          as: "transports",
        },
      },
      {
        $lookup: {
          from: "meal",
          localField: "_id",
          foreignField: "bookingId",
          as: "meals",
        },
      },
      {
        $lookup: {
          from: "guides",
          localField: "_id",
          foreignField: "bookingId",
          as: "guides",
        },
      },
      {
        $lookup: {
          from: "misc",
          localField: "_id",
          foreignField: "bookingId",
          as: "miscs",
        },
      },
      {
        $lookup: {
          from: "events",
          localField: "_id",
          foreignField: "bookingId",
          as: "events",
        },
      },
      {
        $lookup: {
          from: "costings",
          localField: "costing_objectId",
          foreignField: "_id",
          as: "costingDetails",
        },
      },
      {
        $unwind: {
          path: "$costingDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "costing_tables",
          localField: "costingTableID",
          foreignField: "_id",
          pipeline: [
            { $project: { total_net_rate: 1, id: 1, destinations: 1 } },
          ],
          as: "costingTable_Details",
        },
      },
      {
        $unwind: {
          path: "$costingTable_Details",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "agents",
          localField: "agentID",
          foreignField: "_id",
          // pipeline: [{ $project: { name: 1, id: 1,  } }],
          as: "agent_details",
        },
      },
      {
        $unwind: {
          path: "$agent_details",
          preserveNullAndEmptyArrays: true,
        },
      },
    ]);

    if (costings.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    const response = costings.map((data) =>
      sendResponse.replaceNullWithEmptyString(data)
    );

    return sendResponse.success(res, response);
  } catch (error) {
    console.error("Error in findBooking:", error);
    return sendResponse.error(res, error, "Something went wrong");
  }
};

const addBooking = async (req, res) => {
  const {
    branch,
    agentName,
    agentID,
    agentHandlingPerson,
    agentPhoneNo,
    clientName,
    clientPhoneNo,
    tourManagerPhoneNo,
    noOfAdults,
    noOfChildren,
    noOfInfant,
    noOfDays,
    noOfNights,
    noOfTourManager,
    noOfGuides,
    arrivalDate,
    departureDate,
    destination,
    status
  } = req.body;

  try {
    // const randomId = "BK" + Math.floor(10000 + Math.random() * 90000);
    const uniqueId = await generateUniqueId("BOK", 5);

    const newBooking = new Booking({
      bookingId: uniqueId,
      branch,
      agentID,
      agentName,
      agentHandlingPerson,
      agentPhoneNo,
      clientName,
      clientPhoneNo,
      tourManagerPhoneNo,
      noOfAdults,
      noOfChildren,
      noOfInfant,
      noOfDays,
      noOfNights,
      noOfTourManager,
      noOfGuides,
      arrivalDate,
      departureDate,
      destination,
      status
    });

    const costing = await newBooking.save();
    if (!costing) {
      return sendResponse.error(res, "", "Failed to Add Booking");
    }


    return sendResponse.created(res, "Booking Added Successfully");

  } catch (error) {
    console.error("Error adding costing:", error.message);

    return sendResponse.error(res, error.message, "Failed to Add Booking and Entities");
  }
};

const updateBooking = async (req, res) => {
  const Id = req.params.id;
  const {
    branch,
    agentName,
    agentID,
    agentHandlingPerson,
    agentPhoneNo,
    clientName,
    clientPhoneNo,
    tourManagerPhoneNo,
    noOfAdults,
    noOfChildren,
    noOfInfant,
    noOfDays,
    noOfNights,
    noOfTourManager,
    noOfGuides,
    arrivalDate,
    departureDate,
    destination,
    status
  } = req.body;

  try {
    const findBooking = await Booking.findById(Id);
    if (!findBooking) {
      return sendResponse.error(res, "", "Booking Not Found");
    }

    const fieldsToUpdate = {
      branch: branch,
      agentName: agentName,
      agentID: agentID,
      agentHandlingPerson: agentHandlingPerson,
      agentPhoneNo: agentPhoneNo,
      clientName: clientName,
      clientPhoneNo: clientPhoneNo,
      tourManagerPhoneNo: tourManagerPhoneNo,
      noOfAdults: noOfAdults,
      noOfChildren: noOfChildren,
      noOfInfant: noOfInfant,
      noOfDays: noOfDays,
      noOfNights: noOfNights,
      noOfTourManager: noOfTourManager,
      noOfGuides: noOfGuides,
      arrivalDate: arrivalDate,
      departureDate: departureDate,
      destination: destination,
      status: status,
    };

    const changes = history.compareFields(
      fieldsToUpdate,
      findBooking.toObject()
    );

    const updatedBooking = await Booking.findByIdAndUpdate(Id, fieldsToUpdate, {
      new: true,
    });

    if (updatedBooking && changes) {
      await history.store(Id, changes, "costing");
    }

    if (updatedBooking) {
      return sendResponse.success(
        res,
        updatedBooking,
        "Booking Updated Successfully"
      );
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Update");
  }
};

const deleteBooking = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await Booking.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, "", "Booking Deleted Successfully");
    } else {
      return sendResponse.error(res, "", "Booking not found");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Delete");
  }
};

const checkBooking = async (req, res) => {
  const { bookingId } = req.body;
  console.log("bookingId", bookingId)
  try {
    const costing = await Booking.findOne({ bookingId: bookingId });
    if (costing) {
      console.log("Booking Id Exist")
      return sendResponse.success(res, true, "Booking Id Exist");
    } else {
      console.log("Booking Id notFound")
      return sendResponse.error(res, false, "Booking Id notFound");
    }
  } catch (error) {
    console.log("Error in checkBooking", error)
    return sendResponse.error(res, error, "something went wrong");
  }
};

module.exports = {
  booking,
  branchWiseBookings,
  addBooking,
  findBooking,
  updateBooking,
  deleteBooking,
  checkBooking,
};
