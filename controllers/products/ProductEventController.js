const Event = require('../../models/products/ProductEvent');
const sendResponse = require('../../utils/sendApiResponse');

const events = async (req, res) => {

    try {   
      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await Event.countDocuments();


      const skip = (page - 1) * limit;

        const events = await Event.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = events.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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
}
 
const branchWiseEvents = async (req, res) => {

    const branch = req.params.branch;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    const totalItems = await Event.countDocuments();


    const skip = (page - 1) * limit;


    try {
        const events = await Event.find({ branch: { $regex: `^${branch}$`, $options: 'i' }  }).sort({ createdAt: -1 }).skip(skip).limit(limit);
        const response = events.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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
}

const findEvent = async (req, res) => {
    try {
        const Id = req.params.id;
        const event = await Event.findById(Id);

        if (!event) {
            return sendResponse.error(res, '', 'Event Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(event.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Find');
    }
};

const addEvent = async (req, res) => {
    
    const {
        branch,
        ItemName, 
        noOfItem, 
        unitPrice, 
        totalPrice, 
        tax, 
        totalAmount, 
        remarks, 
    } = req.body;

    try {
    
        const newEvent = new Event({ 
            branch,
            ItemName,
            noOfItem,
            unitPrice,
            totalPrice,
            tax,
            totalAmount,
            remarks
        });

        const event = await newEvent.save();

        if (event) {
            return sendResponse.success(res, 'Event Added Successfully');
        }


    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Add');
    }
}

const updateEvent = async (req, res) => {
    
    const Id = req.params.id;
    
    const {
        branch,
        ItemName,
        noOfItem,
        unitPrice,
        totalPrice,
        tax,
        totalAmount,
        remarks,
    } = req.body;


    try { 
        const findEvent = await Event.findById(Id);
    
        if (!findEvent) 
        {
            return sendResponse.error(res, '', 'EventId Not Found');
        }

        const fieldsToUpdate = {
            branch: branch,
            ItemName: ItemName,
            noOfItem: noOfItem,
            unitPrice: unitPrice,
            totalPrice: totalPrice,
            tax: tax,
            totalAmount: totalAmount,
            remarks: remarks
     
        };
   
        const event = await Event.findByIdAndUpdate(
            Id,
             fieldsToUpdate ,
            { new: true }
        );

        if (event) {
            return sendResponse.success(res, event, 'Event Updated Successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');
    }

};

const deleteEvent = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Event.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Event Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Event not found');
        }
    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {

    addEvent,
    branchWiseEvents,
    updateEvent,
    events,
    findEvent,
    deleteEvent

};
