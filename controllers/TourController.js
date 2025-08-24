const { validateTour } = require('../validator/tourValidation');

const Booking = require('../models/Booking');
const Tour = require('../models/Tour');

const sendResponse = require('../utils/sendApiResponse');
const history = require('../utils/history');

const tours = async (req, res) => {

    try {
        const tours = await Tour.find();
        const response = tours.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {

        return sendResponse.error(res, error, 'something went wrong');
    }
}

const branchWiseTours = async (req, res) => {

    const branch = req.params.branch;
    try {
        const tours = await Tour.find({ branch: { $regex: `^${branch}$`, $options: 'i' } });
        const response = tours.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));
        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');

    }
}

const findTour = async (req, res) => {
    try {
        const Id = req.params.id;
        const tour = await Tour.findById(Id);

        if (!tour) {
            return sendResponse.error(res, '', 'Tour Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(tour.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to find'); // Ensure to send only the error
    }
};

const addTour = async (req, res) => {
    const {
        bookingId,
        branch,
        supplier,
        supplier_two,
        date,
        transferType,
        tourTime,
        pickupTime,
        paxType, // Single paxType
        unitPrice,
        grossPrice,
        totalNoofPax,
        totalAmount,
        totalAmount_two,
        PaymentDueDate,
        voucher,
        firstRemarks,
        pickupLocation,
        dropLocation,
        vehicleType,
        noOfVehicle,
        driverName,
        driverContactNo,
        ratePerVehicle,
        tax,
        secondRemarks,
        tourName,
        confirmationNo,
        confirmationBy,
        status,
        hotelName,
        valueAddedTax,
    } = req.body;
  
    try {
      // Validate if the Booking entity exists
      const findBooking = await Booking.findById(bookingId);
      if (!findBooking) {
        return sendResponse.error(res, '', 'Booking ID Not Found');
      }

        // Handle cases where certain fields may be arrays
       
        if (typeof paxType === 'string') {
            paxType = JSON.parse(paxType);
        }
        if (typeof unitPrice === 'string') {
            unitPrice = JSON.parse(unitPrice);
        }
        if (typeof grossPrice === 'string') {
            grossPrice = JSON.parse(grossPrice);
        }
        // Iterate over paxTypes (or other array-based fields) and create new Tour entries
          const addNewTour = new Tour({
            bookingId: bookingId || undefined,
            branch: branch || undefined,
            supplier: supplier || undefined,
            supplier_two: supplier_two || undefined,
            date: date || undefined,
            transferType: transferType || undefined,
            tourTime: tourTime || undefined,
            pickupTime: pickupTime || undefined,
            paxType: paxType || undefined, // Single paxType
            unitPrice: unitPrice || undefined,
            grossPrice: grossPrice || undefined,
            totalNoofPax: totalNoofPax || undefined,
            totalAmount: totalAmount || undefined,
            totalAmount_two: totalAmount_two || undefined,
            PaymentDueDate: PaymentDueDate || undefined,
            voucher: voucher || undefined,
            firstRemarks: firstRemarks || undefined,
            pickupLocation: pickupLocation || undefined,
            dropLocation: dropLocation || undefined,
            vehicleType: vehicleType || undefined,
            noOfVehicle: noOfVehicle || undefined,
            driverName: driverName || undefined,
            driverContactNo: driverContactNo || undefined,
            ratePerVehicle: ratePerVehicle || undefined,
            tax: tax || undefined,
            secondRemarks: secondRemarks || undefined,
            tourName: tourName || undefined,
            confirmationNo: confirmationNo || undefined,
            confirmationBy: confirmationBy || undefined,
            status: status || undefined,
            hotelName: hotelName || undefined,
            valueAddedTax: valueAddedTax || undefined,
            pickupLocation: pickupLocation || undefined,
            dropLocation: dropLocation || undefined,
          })
  
          const response = addNewTour.save()

          if(!response){
              return sendResponse.error(res, '', 'Failed to Add Tours');
          }
          
          return sendResponse.created(res, response, 'Tours Added Successfully');
      // Await all promises to resolve and flatten the array
  
    } catch (error) {
      return sendResponse.error(res, error.message, 'Failed to Add Tours');
    }
};
  

const updateTour = async (req, res) => {
    const isValid = validateTour(req.body);
    if (!isValid) return;

    const Id = req.params.id;
    const {
        bookingId,
        branch,
        supplier,
        supplier_two,
        date,
        transferType,
        tourTime,
        pickupTime,
        paxType,
        unitPrice,
        grossPrice,
        totalNoofPax,
        totalAmount,
        totalAmount_two,
        PaymentDueDate,
        voucher,
        firstRemarks,
        pickupLocation,
        dropLocation,
        vehicleType,
        noOfVehicle,
        driverName,
        driverContactNo,
        ratePerVehicle,
        tax,
        secondRemarks,
        tourName,
        confirmationNo,
        confirmationBy,
        status,
        hotelName,
        valueAddedTax,
    } = req.body;
    try {
        const findTour = await Tour.findById(Id);
        if (!findTour) {
            return sendResponse.error(res, '', 'Tour Not Found');
        }
        const findBooking = await Booking.findById(bookingId);
        if (!findBooking) {
            return sendResponse.error(res, '', 'Booking Id Not Found');
        }

        const fieldsToUpdate = {
            bookingId: bookingId,
            branch: branch,
            supplier: supplier,
            supplier_two: supplier_two,
            date: date,
            transferType: transferType,
            tourTime: tourTime,
            pickupTime: pickupTime,
            paxType: paxType,
            unitPrice: unitPrice,
            grossPrice: grossPrice,
            totalNoofPax: totalNoofPax,
            totalAmount: totalAmount,
            totalAmount_two: totalAmount_two,
            PaymentDueDate: PaymentDueDate,
            voucher: voucher,
            firstRemarks: firstRemarks,
            pickupLocation: pickupLocation,
            dropLocation: dropLocation,
            vehicleType: vehicleType,
            noOfVehicle: noOfVehicle,
            driverName: driverName,
            driverContactNo: driverContactNo,
            ratePerVehicle: ratePerVehicle,
            tax: tax,
            secondRemarks: secondRemarks,
            tourName: tourName,
            confirmationNo: confirmationNo,
            confirmationBy: confirmationBy,
            status: status,
            hotelName: hotelName,
            valueAddedTax: valueAddedTax,
        }

        const changes = history.store(fieldsToUpdate, findTour.toObject());

        // Update the tour with the provided details
        const tour = await Tour.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true }
        );

        if (tour && changes) {

            await history.store(bookingId, changes, 'tours');
        }

        // Check if updates were successful
        if (tour) {
            return sendResponse.success(res, tour, 'Tour Updated Successfully');
        }

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Update');

    };
}

const deleteTour = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Tour.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Tour Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Tour not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');

    }
};


module.exports = {
    addTour,
    tours,
    branchWiseTours,
    findTour,
    deleteTour,
    updateTour
};
