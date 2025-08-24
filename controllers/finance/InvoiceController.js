const sendResponse = require('../../utils/sendApiResponse');
const Invoice = require('../../models/finance/Invoice.js');
const Notification = require('../../models/Notification.js');
const Booking=require("../../models/Booking.js")

const Invoices = async (req, res) => {
    try {
        const invoices = await Invoice.find().sort({ createdAt: -1 })

      
        const response = invoices.map(data => {
            const host = req.get('host');
            const dataObj = data.toObject(); 
            dataObj.filelink = dataObj.file ? `http://${host}/public/uploads/invoice/${dataObj.file}` : '';

          
            return sendResponse.replaceNullWithEmptyString(dataObj);
        });

        
        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        
        return sendResponse.success(res, response);

    } catch (error) {
        
        return sendResponse.error(res, error, 'Something went wrong');
    }
};

const branchWiseInvoice = async (req, res) => {
    const branch = req.params.branch;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    const totalItems = await Invoice.countDocuments();


    const skip = (page - 1) * limit;


    try {
        const invoices = await Invoice.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = invoices.map(data => {
            const host = req.get('host');
            const dataObj = data.toObject(); 
            dataObj.filelink = dataObj.file ? `http://${host}/public/uploads/invoice/${dataObj.file}` : '';

           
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

const findInvoice = async (req, res) => {
    try {
        const Id = req.params.id;
        const data = await Invoice.findById(Id);

        if (!data) {
            return sendResponse.error(res, '', 'Invoice Not Found');
        }

        const invoice = data.toObject();

        const host = req.get('host');
        invoice.filelink = invoice.file ? `http://${host}/public/uploads/invoice/${invoice.file}` : '';
        const response = sendResponse.replaceNullWithEmptyString(invoice);
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong'); 
    }
};

const addInvoice = async (req, res) => {
    // Validate PDF file
    if (req.file) {
        const allowedFileTypes = ['application/pdf'];
        if (!allowedFileTypes.includes(req.file.mimetype)) {
            return sendResponse.error(res, '', 'Only PDF files are allowed');
        }
    }

    const invoiceId= Math.floor(10000000 + Math.random() * 90000000);
    console.log(invoiceId)

    const {
        branch,
        bookingId,
        payment_type,
        clientName,
        bank,
        totalAmount,
        date,
        status
    } = req.body;

    try {
        const booking = await Booking.findOne({ bookingId });

        if (!booking) {
          return sendResponse.error(res, '', `Booking with ID ${bookingId} not found`);
        }
    

        const file = req.file ? req.file.filename : null;

        const newInvoice = new Invoice({
            branch,
            bookingId: booking._id,
            invoiceId: invoiceId,
            payment_type,
            file,
            clientName,
            bank,
            totalAmount,
            date,
            status

        });
        const invoice = await newInvoice.save();

        
        const newNotification = new Notification({
            invoiceId: invoice._id,
            branch,
        });


        const notification = await newNotification.save();

        if (invoice && notification) {
            return sendResponse.created(res, 'Invoice Added Successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Add');
    }
};

const updateInvoice = async (req, res) => {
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
        invoiceId,
        payment_type,
        customerName,
        bank,
        totalAmount,
        date,
        status


    } = req.body;

    try {
        const findInvoice = await Invoice.findById(Id);

        if (!findInvoice) {

            return sendResponse.error(res, '', 'Invoice Not Found');

        }

        const file = req.file ? req.file.filename : findInvoice.file;

        const fieldsToUpdate = {
            branch: branch,
            bookingId: bookingId,
            invoiceId: invoiceId,
            payment_type: payment_type,
            file: file,
            customerName: customerName,
            bank: bank,
            totalAmount: totalAmount,
            date: date,
            status: status
        }


        const invoice = await Invoice.findByIdAndUpdate(
            Id,

            fieldsToUpdate,

            { new: true }
        );

        if (invoice) {
            return sendResponse.success(res, invoice, 'Invoice updated successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');
    }
};

const deleteInvoice = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Invoice.findByIdAndDelete(Id);
        const NotificationDelete = await Notification.findOneAndDelete({invoiceId:Id});


        if (result && NotificationDelete) {
            return sendResponse.success(res, '', 'Invoice deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Invoice not found');
        }
    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    addInvoice,
    branchWiseInvoice,
    Invoices,
    deleteInvoice,
    updateInvoice,
    findInvoice,
};
