const { validateHotel } = require("../validator/hotelValidation");
const Hotel = require("../models/Hotel");
const Booking = require("../models/Booking");
const history = require("../utils/history");
const sendResponse = require("../utils/sendApiResponse");

const hotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    const response = hotels.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong");
  }
};

const branchWiseHotels = async (req, res) => {
  const branch = req.params.branch;
  try {
    const hotels = await Hotel.find({
      branch: { $regex: `^${branch}$`, $options: "i" },
    });
    const response = hotels.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong");
  }
};

const findHotel = async (req, res) => {
  try {
    const Id = req.params.id;
    const hotel = await Hotel.findById(Id);

    if (!hotel) {
      return sendResponse.error(res, "", "Hotel Not Found");
    }

    const response = sendResponse.replaceNullWithEmptyString(hotel.toObject());
    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Find"); // Ensure to send only the error
  }
};

const addHotel = async (req, res) => {
  const {
    bookingId,
    branch,
    destination,
    hotelName,
    checkIn,
    checkOut,
    totalNight,
    checkOutTime,
    checkInTime,
    beddingType,
    unitPrice,
    grossPrice,
    totalRoom,
    totalAmount,
    paymentDueDate,
    voucher,
    remarks,
    confirmationNo,
    confirmationBy,
    valueAddedTax,
    status,
  } = req.body;

  try {
    // Check if the provided bookingId (Booking ID) exists
    const findBooking = await Booking.findById(bookingId);
    if (!findBooking) {
      return sendResponse.error(res, "", "Booking ID Not Found");
    }

    const newHotel = new Hotel({
      bookingId: bookingId || undefined,
      branch: branch || undefined,
      hotelName: hotelName || undefined,
      destination: destination || undefined,
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      totalNight: totalNight || undefined,
      checkInTime: checkInTime || undefined,
      checkOutTime: checkOutTime || undefined,
      totalRoom: totalRoom || undefined,
      totalAmount: totalAmount || undefined,
      paymentDueDate: paymentDueDate || undefined,
      voucher: voucher || undefined,
      remarks: remarks || undefined,
      beddingType: beddingType || undefined,
      unitPrice: unitPrice || undefined,
      grossPrice: grossPrice || undefined,
      confirmationNo: confirmationNo || undefined,
      confirmationBy: confirmationBy || undefined,
      valueAddedTax: valueAddedTax || undefined,
      status: status || undefined,
    });

    const savedHotel = await newHotel.save();

    if (!savedHotel) {
      return sendResponse.error(res, "", "Failed to Add Hotels");
    }

    return sendResponse.created(res, savedHotel, "Hotels Added Successfully");
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Add");
  }
};

const updateHotel = async (req, res) => {
  const isValid = validateHotel(res, req.body);
  if (!isValid) return;

  const Id = req.params.id;
  const {
    bookingId,
    branch,
    destination,
    hotelName,
    checkIn,
    checkOut,
    totalNight,
    checkOutTime,
    checkInTime,
    beddingType,
    unitPrice,
    grossPrice,
    totalRoom,
    totalAmount,
    paymentDueDate,
    voucher,
    remarks,
    confirmationNo,
    confirmationBy,
    valueAddedTax,
    status,
  } = req.body;

  try {
    const findHotel = await Hotel.findById(Id);
    if (!findHotel) {
      return sendResponse.error(res, "", "Hotel Not Found");
    }
    const findBooking = await Booking.findById(bookingId);
    if (!findBooking) {
      return sendResponse.error(res, "", "Booking Id Not Found");
    }

    const fieldsToUpdate = {
      bookingId: bookingId,
      branch: branch,
      destination: destination,
      hotelName: hotelName,
      checkIn: checkIn,
      checkOut: checkOut,
      totalNight: totalNight,
      checkOutTime: checkOutTime,
      checkInTime: checkInTime,
      beddingType: beddingType,
      unitPrice: unitPrice,
      grossPrice: grossPrice,
      totalRoom: totalRoom,
      totalAmount: totalAmount,
      paymentDueDate: paymentDueDate,
      voucher: voucher,
      remarks: remarks,
      confirmationNo: confirmationNo,
      confirmationBy: confirmationBy,
      valueAddedTax: valueAddedTax,
      status: status,
    };

    const changes = history.compareFields(fieldsToUpdate, findHotel.toObject());

    const hotel = await Hotel.findByIdAndUpdate(Id, fieldsToUpdate, {
      new: true,
    });

    if (hotel && changes) {
      await history.store(bookingId, changes, "hotels");
    }

    if (hotel) {
      return sendResponse.success(res, hotel, "Hotel updated successfully");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Update");
  }
};

const deleteHotel = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await Hotel.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, "", "Hotel deleted successfully");
    } else {
      return sendResponse.error(res, "", "Hotel not found");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Delete");
  }
};

module.exports = {
  addHotel,
  hotels,
  branchWiseHotels,
  deleteHotel,
  findHotel,
  updateHotel,
};
