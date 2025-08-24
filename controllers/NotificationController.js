

const sendResponse = require('../utils/sendApiResponse');
const Notification = require('../models/Notification');

const notifications = async (req, res) => {
    const branch = req.params.branch;
    const userId = req.params.id;

    try {
        // Fetch notifications matching the branch, sorted by creation date
        const data = await Notification.find({ branch: { $regex: `^${branch}$`, $options: 'i' } })
            .sort({ createdAt: -1 });

        let unreadCount = 0; // Initialize unread notifications count

        // Loop through the notifications to count the unread ones
        for (const notification of data) {
            // Check if the user has read the notification
            const userExists = notification.read_by.some(read => read.userId.toString() === userId);

            // Increment the unread count if the user hasn't read the notification
            if (!userExists) {
                unreadCount++;
            }
        }

        // Return the count of unread notifications
        return sendResponse.success(res, { unreadCount }, 'Unread notifications count fetched successfully');
    }catch (error) {
        // Handle any errors and send an error response
        return sendResponse.error(res, error, 'Something went wrong');
    }
};

const markAsRead = async (req, res) => {
    const branch = req.params.branch;
    const userId = req.params.id;

    try {

        const data = await Notification.find({ branch: { $regex: `^${branch}$`, $options: 'i' } })
            .sort({ createdAt: -1 });

        // Populate the invoiceId field in the found notifications
        const notifications = await Notification.populate(data, [{ path: 'invoiceId' }]);


        const response = await Promise.all(
            notifications.map(async (notification) => {
              
                const userExists = notification.read_by.some(read => read.userId.toString() === userId);

                if (!userExists) {
                    notification.read_by.push({ userId }); // Add userId to the read_by array
                    await notification.save(); // Save the updated notification
                }
                return sendResponse.replaceNullWithEmptyString(notification.toObject());
            })
        );

        // Check if any notifications are left after processing
        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        // Send success response with the processed notifications
        return sendResponse.success(res, response);

    } catch (error) {
        // Send error response in case of failure
        return sendResponse.error(res, error, 'Something went wrong');
    }
}



module.exports = {
    notifications,
    markAsRead,
};
