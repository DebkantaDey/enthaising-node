
const ProductFlight = require('../../models/products/ProductFlight');
const sendResponse = require('../../utils/sendApiResponse');

const flights = async (req, res) => {

    try {
        const flights = await ProductFlight.find();
        const response = flights.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error);
    }
}

const branchWiseflights = async (req, res) => {

    const branch = req.params.branch;
    try {
        const flights = await ProductFlight.find({  branch: { $regex: `^${branch}$`, $options: 'i' } });
        const response = flights.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {
        return sendResponse.error(res, error);
    }
}
   
const findFlight = async (req, res) => {
    try {
        const Id = req.params.id;
        const flight = await ProductFlight.findById(Id);


        if (!flight) {
            return sendResponse.error(res, '', 'ProductFlight Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(flight.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong'); // Ensure to send only the error
    }
};

const addFlight = async (req, res) => {
  
    const {
        branch,
        flightNumber,
        airportCode,
        airportName,
        adults, 
        children, 
        infants, 
        tourManager, 
        totalPax
    } = req.body;

    try {
  
        const newFlight = new ProductFlight({
            branch,
            flightNumber,
            airportCode,
            airportName,
            adults,
            children,
            infants,
            tourManager,
            totalPax
        });

        const flight = await newFlight.save();

        if (flight) {

            return sendResponse.created(res, 'ProductFlight Added Successfully');

        }


    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Add');
    }
}

const updateFlight = async (req, res) => {
   
    const Id = req.params.id;
    const {
        branch, 
        flightNumber, 
        airportCode,
        airportName,
        adults, 
        children, 
        infants, 
        tourManager, 
        totalPax
    } = req.body;

    try {
        const findFlight = await ProductFlight.findById(Id);
        if (!findFlight) {
            return sendResponse.error(res, '', 'ProductFlight Not Found');
        }
     
        const fieldsToUpdate = {
            branch: branch,
            flightNumber: flightNumber,
            airportCode :airportCode,
            airportName : airportName,
            adults: adults,
            children: children,
            infants: infants,
            tourManager: tourManager,
            totalPax: totalPax
        }

        const flight = await ProductFlight.findByIdAndUpdate(
            Id,
           fieldsToUpdate,
            { new: true }
        );


        if (flight) {

            return sendResponse.success(res, flight, 'ProductFlight Updated Successfully');
        }

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Update');
    }
}

const deleteFlight = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await ProductFlight.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'ProductFlight Deleted Successfully');
        }
        else {
            return sendResponse.error(res, '', 'ProductFlight not found');
        }
    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    addFlight,
    flights,
    branchWiseflights,
    findFlight,
    deleteFlight,
    updateFlight
};
