const Booking = require("../models/Booking");
const Flight = require("../models/Flight");
const { validateFlight } = require("../validator/flightValidation");
const history = require("../utils/history");
const sendResponse = require("../utils/sendApiResponse");

const flights = async (req, res) => {
  try {
    const flights = await Flight.find();
    const response = flights.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error);
  }
};

const branchWiseflights = async (req, res) => {
  const branch = req.params.branch;
  try {
    const flights = await Flight.find({
      branch: { $regex: `^${branch}$`, $options: "i" },
    });
    const response = flights.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error);
  }
};

const findFlight = async (req, res) => {
  try {
    const Id = req.params.id;
    const flight = await Flight.findById(Id);

    if (!flight) {
      return sendResponse.error(res, "", "Flight Not Found");
    }

    const response = sendResponse.replaceNullWithEmptyString(flight.toObject());
    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong"); // Ensure to send only the error
  }
};

const addFlight = async (req, res) => {
  const { bookingId, flightDetails } = req.body;
  console.log('flightDetails---', flightDetails);
  console.log('bookingId---', bookingId);
  console.log('req.body---', req.body);
  

  try {
    // Check if the provided bookingId (Booking ID) exists
    const findBooking = await Booking.findById(bookingId);
    if (!findBooking) {
      console.error("Booking ID Not Found:", bookingId); // Detailed log
      return sendResponse.error(res, "", "Booking ID Not Found");
    }

    const newFlight = new Flight({
      bookingId: bookingId || "",
      branch: flightDetails?.branch || "",
      flight_number: flightDetails?.flight_number || "",
      airport_code: flightDetails?.airport_code || "",
      airport_name: flightDetails?.airport_name || "",
      departure_date: flightDetails?.departure_date || "",
      arrival_date: flightDetails?.arrival_date || "",
      departure_city: flightDetails?.departure_city || "",
      arrival_city: flightDetails?.arrival_city || "",
      departure_time: flightDetails?.departure_time || "",
      arrival_time: flightDetails?.arrival_time || "",
      flight_api_details: flightDetails?.flight_api_details || "",
      adults: flightDetails?.adults || "",
      children: flightDetails?.children || "",
      infants: flightDetails?.infants || "",
      tour_manager: flightDetails?.tour_manager || "",
      total_pax: flightDetails?.total_pax || "",
    });
    // console.log(newFlight);
    const savedFlight = await newFlight.save();
    if (!savedFlight) {
      return sendResponse.error(res, "", "Failed to Add Flight");
    }

    // const savedFlights = await Promise.all(flightPromises);

    return sendResponse.created(res, savedFlight, "Flight Added Successfully");
    // if (savedFlights.length > 0) {
    // } else {
    //     return sendResponse.error(res, '', 'Failed to Add Flights');
    // }
  } catch (error) {
    console.error("Error adding flight:", error); // Detailed log
    return sendResponse.error(res, error.message, "Failed to Add Flight");
  }
};

const updateFlight = async (req, res) => {
  // const isValid = validateFlight(res, req.body);
  // if (!isValid) return;

  const Id = req.params.id;
  const {
    bookingId,
    branch,
    flight_number,
    airport_code,
    airport_name,
    arrival_date,
    departure_date,
    departure_city,
    arrival_city,
    departure_time,
    arrival_time,
    flight_api_details,
    adults,
    children,
    infants,
    tour_manager,
    total_pax,
  } = req.body;

  try {
    const findFlight = await Flight.findById(Id);

    if (!findFlight) {
      return sendResponse.error(res, "", "Flight Not Found");
    }

    const findBooking = await Booking.findById(bookingId);

    if (!findBooking) {
      return sendResponse.error(res, "", "BookingId Not Found");
    }

    const fieldsToUpdate = {
      bookingId: bookingId,
      branch: branch,
      flight_number: flight_number,
      airport_code: airport_code,
      airport_name: airport_name,
      departure_date: departure_date,
      arrival_date: arrival_date,
      departure_city: departure_city,
      arrival_city: arrival_city,
      departure_time: departure_time,
      arrival_time: arrival_time,
      flight_api_details: flight_api_details,
      adults: adults,
      children: children,
      infants: infants,
      tour_manager: tour_manager,
      total_pax: total_pax,
    };

    const changes = history.compareFields(
      fieldsToUpdate,
      findFlight.toObject()
    );

    const flight = await Flight.findByIdAndUpdate(Id, fieldsToUpdate, {
      new: true,
    });

    if (flight && changes) {
      await history.store(bookingId, changes, "flights");
    }

    if (flight) {
      return sendResponse.success(res, flight, "Flight Updated Successfully");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Update");
  }
};

const deleteFlight = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await Flight.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, "", "Flight Deleted Successfully");
    } else {
      return sendResponse.error(res, "", "Flight not found");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Delete");
  }
};

module.exports = {
  addFlight,
  flights,
  branchWiseflights,
  findFlight,
  deleteFlight,
  updateFlight,
};
