const sendResponse = require('../../utils/sendApiResponse.js');
const Payments = require('../../models/finance/payments.js');
const Notification = require('../../models/Notification.js');

const AllPayments = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 20;
        const maxLimit = 20;
        if (limit > maxLimit) {
            return sendResponse.error(res, '', `Limit must not be greater than ${maxLimit}`);
        }

        const skip = (page - 1) * limit;
        const payments = await Payments.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
        const totalItems = await Payments.countDocuments();
        
        const response = payments.map(data => {
            const host = req.get('host');
            const dataObj = data.toObject(); 
            dataObj.filelink = dataObj.file ? `http://${host}/public/uploads/payment/${dataObj.file}` : '';

            return sendResponse.replaceNullWithEmptyString(dataObj);
        });

        const totalPages = Math.ceil(totalItems / limit);

        if (response.length === 0) {
            return sendResponse.success(res, {
                items: [],
                totalItems: 0,
                totalPages,
                itemsPerPage: limit,
                currentPage: page,
            }, 'Data Not Found');
        }

        return sendResponse.success(res,  {
            items: response,
            totalItems,
            totalPages,
            itemsPerPage: limit,
            currentPage: page,
        });
    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
};

const branchWisePayments = async (req, res) => {
    const branch = req.params.branch;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    
    
    const skip = (page - 1) * limit;
    
    
    try {
        const invoices = await Payments.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit)
        const totalItems = invoices?.length;
        
        const response = invoices.map(data => {
            const host = req.get('host');
            const dataObj = data.toObject(); 
            dataObj.filelink = dataObj.file ? `http://${host}/public/uploads/payment/${dataObj.file}` : '';

           
            return sendResponse.replaceNullWithEmptyString(dataObj);
        });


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

        return sendResponse.success(res,  {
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

const findPayment = async (req, res) => {
    try {
        const Id = req.params.id;
        const data = await Payments.findById(Id);

        if (!data) {
            return sendResponse.error(res, '', 'Payments Not Found');
        }

        const payment = data.toObject();

        const host = req.get('host');
        payment.filelink = payment.file ? `http://${host}/public/uploads/payment/${payment.file}` : '';
        const response = sendResponse.replaceNullWithEmptyString(payment);
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong'); 
    }
};

const addPayment = async (req, res) => {
    // Validate PDF file
    if (req.file) {
        const allowedFileTypes = ['application/pdf'];
        if (!allowedFileTypes.includes(req.file.mimetype)) {
            return sendResponse.error(res, '', 'Only PDF files are allowed');
        }
    }

    const {
        branch,
        bookingId,
        invoice_id,
        payment_id,
        customer_name,
        pay_from,
        travelers,
        bank,
        totalAmount,
        date,
        status
    } = req.body;

    try {
        const file = req.file ? req.file.filename : null;

        const newPayment = new Payments({
            branch,
            bookingId,
            invoice_id,
            payment_id,
            customer_name,
            pay_from,
            travelers,
            file,
            bank,
            totalAmount,
            date,
            status

        });
        const payment = await newPayment.save();

        if (!payment) {
            return sendResponse.error(res, '', 'Failed to Add Payment');
        }
        // const newNotification = new Notification({
        //     paymentId: payment._id,
        //     branch,
        // });


        // const notification = await newNotification.save();

        if (payment) {
            return sendResponse.created(res, 'Payment Added Successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Add');
    }
};

const updatePayment = async (req, res) => {
    const Id = req.params.id;

    // Validate PDF file
    if (req.file) {
        const allowedFileTypes = ['application/pdf'];
        if (!allowedFileTypes.includes(req.file.mimetype)) {
            return sendResponse.error(res, '', 'Only PDF files are allowed');
        }
    }

    const {
        branch,
        bookingId,
        invoice_id,
        payment_id,
        customer_name,
        pay_from,
        travelers,
        bank,
        totalAmount,
        date,
        status


    } = req.body;

    try {
        const findPayment = await Payments.findById(Id);

        if (!findPayment) {

            return sendResponse.error(res, '', 'Payment Not Found');

        }

        const file = req.file ? req.file.filename : findPayment.file;

        const fieldsToUpdate = {
            branch: branch,
            bookingId: bookingId,
            invoice_id: invoice_id,
            payment_id: payment_id,
            customer_name: customer_name,
            pay_from: pay_from,

            file: file,
            travelers: travelers,
            bank: bank,
            totalAmount: totalAmount,
            date: date,
            status: status
        }


        const payment = await Payments.findByIdAndUpdate(
            Id,

            fieldsToUpdate,

            { new: true }
        );

        if (payment) {
            return sendResponse.success(res, payment, 'Payment updated successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');
    }
};

const deletePayment = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Payments.findByIdAndDelete(Id);
        // const NotificationDelete = await Notification.findOneAndDelete({paymentId:Id});


        if (result) {
            return sendResponse.success(res, '', 'Payment deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Payment not found');
        }
    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    addPayment,
    branchWisePayments,
    AllPayments,
    updatePayment,
    findPayment,
    deletePayment
};
