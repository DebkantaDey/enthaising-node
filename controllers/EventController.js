const { validateEvent } = require('../validator/eventValidation');

const Booking = require('../models/Booking');
const Event = require('../models/Event');

const sendResponse = require('../utils/sendApiResponse');
const history = require('../utils/history');

const events = async (req, res) => {

    try {
        const events = await Event.find();
        const response = events.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response)

    } catch (error) {

        return sendResponse.error(res, error, 'something went wrong');
    }
}

const branchWiseEvents = async (req, res) => {

    const branch = req.params.branch;
    try {
        const events = await Event.find({ branch: { $regex: `^${branch}$`, $options: 'i' } });
        const response = events.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {

            return sendResponse.success(res, [], 'Data Not Found');

        }

        return sendResponse.success(res, response)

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
    // Validate the request body
    // const isValid = validateEvent(res, req.body);
    // if (!isValid) return;

    const {
        bookingId,
        eventDetails = [] // Array of event details
    } = req.body;

    try {
        const findBooking = await Booking.findById(bookingId);
        if (!findBooking) {
            return sendResponse.error(res, '', 'Booking ID Not Found');
        }

        // Process each event detail
        const savedEvents = await Promise.all(
            eventDetails.map(detail => {
 
                // Create and save each Event item
                return new Event({
                    bookingId,
                    branch: detail.branch,
                    date: detail.date,
                    itemName: detail.itemName,
                    noOfItems: detail.noOfItems,
                    unitPrice: detail.unitPrice,
                    totalPrice: detail.totalPrice,
                    tax: detail.tax,
                    valueTax: detail.valueTax,
                    totalAmount: detail.totalAmount,
                    remarks: detail.remarks
                }).save();
            })
        );

        if (savedEvents.length > 0) {
            return sendResponse.created(res, savedEvents, 'Events Added Successfully');
        } else {
            return sendResponse.error(res, '', 'Failed to Add Events');
        }
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Add');
    }
};

const updateEvent = async (req, res) => {
    const isValid = validateEvent(res, req.body);
    if (!isValid) return;

    const Id = req.params.id;
    const {
        bookingId,
        branch,
        date,
        itemName,
        noOfItems,
        unitPrice,
        totalPrice,
        tax,
        valueTax,
        totalAmount,
        remarks,

    } = req.body;
    
    console.log('req.body---', req.body);

    try {
        const findEvent = await Event.findById(Id);

        if (!findEvent) {
            return sendResponse.error(res, '', 'EventId Not Found');
        }

        const findBooking = await Booking.findById(bookingId);
        if (!findBooking) {
            return sendResponse.error(res, '', 'BookingId Not Found');
        }

        const fieldsToUpdate = {
            bookingId: bookingId,
            branch: branch,
            date: date,
            itemName: itemName,
            noOfItems: noOfItems,
            unitPrice: unitPrice,
            totalPrice: totalPrice,
            tax: tax,
            valueTax: valueTax,
            totalAmount: totalAmount,
            remarks: remarks
        };

        // const changes = history.compareFields(fieldsToUpdate, findEvent.toObject());

        const event = await Event.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true }
        );

        // if (event && changes) {
        //     await history.store(bookingId, changes, 'events')
        // }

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
    updateEvent,
    events,
    branchWiseEvents,
    findEvent,
    deleteEvent
};


