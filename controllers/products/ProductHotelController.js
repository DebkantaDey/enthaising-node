
const sendResponse = require('../../utils/sendApiResponse');
const Hotel = require('../../models/products/ProductHotel');


const hotels = async (req, res) => {
    try {

        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;

        const totalItems = await Hotel.countDocuments();


        const skip = (page - 1) * limit;

        const hotels = await Hotel.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = hotels.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, {
                items: [],
                totalItems: 0,
                totalPages: 0,
                itemsPerPage: limit,
                currentPage: page,
            }, 'Data Not Found');
        }

        const totalPages = Math.ceil(totalItems / limit);

        return sendResponse.success(res, {
            items: response,
            totalItems,
            totalPages,
            itemsPerPage: limit,
            currentPage: page,
        });

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};


const branchWiseHotels = async (req, res) => {

    const branch = req.params.branch;

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  const totalItems = await Hotel.countDocuments();

  const skip = (page - 1) * limit;

    try {
        // const hotels = await Hotel.find({ branch: { $regex: `^${branch}$`, $options: 'i' } });

        const hotels = await Hotel.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit);

        const response = hotels.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, {
                items: [],
                totalItems: 0,
                totalPages: 0,
                itemsPerPage: limit,
                currentPage: page,
                }, 'Data Not Found');
        }

        const totalPages = Math.ceil(totalItems / limit);
        
        return sendResponse.success(res, {
            items: response,
          totalItems,
          totalPages,
          itemsPerPage: limit,
          currentPage: page,
        });

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};


const findHotel = async (req, res) => {
    try {
        const Id = req.params.id;
        const hotel = await Hotel.findById(Id);


        if (!hotel) {
            return sendResponse.error(res, '', 'Hotel Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(hotel.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Find'); // Ensure to send only the error
    }
};


const addHotel = async (req, res) => {

    const {
        branch,
        country,
        destination,
        remarks,
        state,
        city,
        hotel_details,
        enthPrice
    } = req.body;

    try {
        
        const newHotel = new Hotel({ 
            branch,
            destination, 
            remarks,
            country,
            state,
            city,
            hotel_details,
            enthPrice
        });

        const hotel = await newHotel.save();

        if (hotel) {
            return sendResponse.created(res, hotel, 'Hotel Added Successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Add');
    }
};


const updateHotel = async (req, res) => {

    const Id = req.params.id;
    const {
        branch,
        destination,
        remarks,
        country,
        state,
        hotel_details,
        enthPrice
    } = req.body;

    try {
        const findHotel = await Hotel.findById(Id);
        if (!findHotel) {
            return sendResponse.error(res, '', 'Hotel Not Found');
        }

        const fieldsToUpdate = {
            branch: branch,
            destination: destination,
            remarks: remarks,
            country: country,
            state: state,
            hotel_details: hotel_details,
            enthPrice: enthPrice
        }

        const hotel = await Hotel.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true }
        );

        if (hotel) {
            return sendResponse.success(res, hotel, 'Hotel updated successfully');
        }

    }
    catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');

    }
};


const deleteHotel = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Hotel.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Hotel deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Hotel not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    addHotel,
    hotels,
    branchWiseHotels,
    deleteHotel,
    findHotel,
    updateHotel
};
