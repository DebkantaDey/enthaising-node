
const { validateTransport } = require('../validator/transPortValidation');

const Booking = require('../models/Booking');
const TransPort = require('../models/TransPort');
const sendResponse = require('../utils/sendApiResponse');
const history = require('../utils/history');

const transports = async (req, res) => {

    try {
        const transports = await TransPort.find();
        const response = transports.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');

    }
}

const branchWiseTransports = async (req, res) => {

    const branch = req.params.branch;
    try {
        const transports = await TransPort.find({ branch: { $regex: `^${branch}$`, $options: 'i' } });
        const response = transports.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
}

const findTransPort = async (req, res) => {
    try {
        const Id = req.params.id;
        const transport = await TransPort.findById(Id);

        if (!transport) {
            return sendResponse.error(res, '', 'TransPort Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(transport.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Find');

    }
};
const addTransPort = async (req, res) => {
    const { 
        bookingId,
        branch,
        transport_type,
        destination,
        transport,
        supplier,
        flightNo,
        arrivalTime,
        departureTime,
        vehicleType,
        totalVehicle,
        vehicleNo,
        noOfNights,
        noOfDay,
        guideName,
        noOfGuide,
        guideContactNo,
        totalHours,
        extraHours,
        airportRepName,
        airportRepNo,
        // paxType: detail.paxType || "",
        firstRemarks,
        ratePerVehicle,
        tax,
        totalAmount,
        ratePerVehicleforEightHours,
        ratePerExtraHour,
        ratePerVehiclePerDay,
        RatePerDriverPerDay,
        secondRemarks,
        pickupTime,
        dropTime,
        arrivalDate,
        departureDate,
        pickup,
        drop,

        adult,
        children,
        infant,
        tour_leader,
        voucher,
        booking_status,
    } = req.body;

    try {
        // Check if the costing entry exists
        const findBooking = await Booking.findById(bookingId);
        if (!findBooking) {
            return sendResponse.error(res, '', 'Booking ID Not Found');
        }

        // Process each transport detail
        // const transportPromises = transportDetails.map(detail => {
            // Create a new TransPort instance for each transport detail
            const newTransport = new TransPort({
                bookingId: bookingId || "",
                branch: branch || "",
                transport_type: transport_type || "",
                destination: destination || "",
                transport: transport || "",
                supplier: supplier || "",
                flightNo: flightNo || "",
                arrivalTime: arrivalTime || "",
                departureTime: departureTime || "",
                vehicleType: vehicleType || "",
                totalVehicle: totalVehicle || "",
                vehicleNo: vehicleNo || "",
                noOfNights: noOfNights || "",
                noOfDay: noOfDay || "",
                guideName: guideName || "",
                noOfGuide: noOfGuide || "",
                guideContactNo: guideContactNo || "",
                totalHours: totalHours || "",
                extraHours: extraHours || "",
                airportRepName: airportRepName || "",
                airportRepNo: airportRepNo || "",
                // paxType: paxType || "",
                firstRemarks: firstRemarks || "",
                ratePerVehicle: ratePerVehicle || "",
                tax: tax || "",
                totalAmount: totalAmount || "",
                ratePerVehicleforEightHours: ratePerVehicleforEightHours || "",
                ratePerExtraHour: ratePerExtraHour || "",
                ratePerVehiclePerDay: ratePerVehiclePerDay || "",
                RatePerDriverPerDay: RatePerDriverPerDay || "",
                secondRemarks: secondRemarks || "",
                pickupTime: pickupTime || "",
                dropTime: dropTime || "",
                arrivalDate: arrivalDate || "",
                departureDate: departureDate || "",
                pickup: pickup || "",
                drop: drop || "",

                adult: adult || "",
                children: children || "",
                infant: infant || "",
                tour_leader: tour_leader || "",
                voucher: voucher || "",
                booking_status: booking_status || "",
            });

            // Save the transport entry and return the promise
        //     return newTransport.save();
        // });

        // Await all transport saving operations
        // const savedTransports = await Promise.all(transportPromises);

        const savedTransport = newTransport.save()

        if (!savedTransport) {
            return sendResponse.error(res, '', 'Failed to Add Transports');
        } 

        return sendResponse.created(res, savedTransport, 'Transports Added Successfully');
        // if (savedTransports.length > 0) {
            //     return sendResponse.created(res, savedTransports, 'Transports Added Successfully');
        // } else {
        //     return sendResponse.error(res, '', 'Failed to Add Transports');
        // }
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Add');
    }
};


const updateTransPort = async (req, res) => {
    const isValid = validateTransport(res, req.body);
    if (!isValid) return;

    const Id = req.params.id;
    const {
        bookingId,
        branch,
        transport_type,
        destination,
        transports,
        supplier,
        flightNo,
        arrivalTime,
        departureTime,
        vehicleType,
        totalVehicle,
        vehicleNo,
        noOfNights,
        noOfDay,
        guideName,
        noOfGuide,
        guideContactNo,
        totalHours,
        extraHours,
        airportRepName,
        airportRepNo,
        paxType,
        firstRemarks,
        ratePerVehicle,
        tax,
        totalAmount,
        ratePerVehicleforEightHours,
        ratePerExtraHour,
        ratePerVehiclePerDay,
        RatePerDriverPerDay,
        secondRemarks,
        pickupTime,
        dropTime,
        arrivalDate,
        departureDate,
        pickup,
        drop,
        adult,
        children,
        infant,
        tour_leader,
        voucher,
        booking_status,
    } = req.body;

    try {
        const findTransPort = await TransPort.findById(Id);
        if (!findTransPort) {
            return sendResponse.error(res, '', 'TransPort Not Found');
        }
        const fieldsToUpdate = {

            bookingId: bookingId,
            branch: branch,
            transport_type: transport_type,
            destination: destination,
            transports: transports,
            supplier: supplier,
            flightNo: flightNo,
            arrivalTime: arrivalTime,
            departureTime: departureTime,
            vehicleType: vehicleType,
            totalVehicle: totalVehicle,
            vehicleNo: vehicleNo,
            noOfNights: noOfNights,
            noOfDay: noOfDay,
            guideName: guideName,
            noOfGuide: noOfGuide,
            guideContactNo: guideContactNo,
            totalHours: totalHours,
            extraHours: extraHours,
            airportRepName: airportRepName,
            airportRepNo: airportRepNo,
            paxType: paxType,
            firstRemarks: firstRemarks,
            ratePerVehicle: ratePerVehicle,
            tax: tax,
            totalAmount: totalAmount,
            ratePerVehicleforEightHours: ratePerVehicleforEightHours,
            ratePerExtraHour: ratePerExtraHour,
            ratePerVehiclePerDay: ratePerVehiclePerDay,
            RatePerDriverPerDay: RatePerDriverPerDay,
            secondRemarks: secondRemarks,
            pickupTime: pickupTime,
            dropTime: dropTime,
            arrivalDate: arrivalDate,
            departureDate: departureDate,
            pickup: pickup,
            drop: drop,
            adult: adult,
            children: children,
            infant: infant,
            tour_leader: tour_leader,
            voucher: voucher,
            booking_status: booking_status,
        }

        const changes = history.compareFields(fieldsToUpdate, findTransPort.toObject());
        const transport = await TransPort.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true }
        );


        if (transport && changes) {
            await history.store(bookingId, changes, 'transports');
        }

        if (transport) {
            return sendResponse.success(res, transport, 'TransPort Updated Successfully');
        }

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Update');
    }
}

const deleteTransPort = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await TransPort.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'TransPort Deleted Successfully');
        }
        else {
            return sendResponse.error(res, '', 'TransPort not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};



module.exports = {
    addTransPort,
    transports,
    branchWiseTransports,
    findTransPort,
    updateTransPort,
    deleteTransPort
};


