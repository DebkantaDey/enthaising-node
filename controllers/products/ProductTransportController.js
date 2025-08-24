
const TransPort = require('../../models/products/ProductTransPort');
const sendResponse = require('../../utils/sendApiResponse');

const transports = async (req, res) => {

    try {

        const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await TransPort.countDocuments();


      const skip = (page - 1) * limit;

        const transports = await TransPort.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = transports.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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

const branchWiseTransports = async (req, res) => {

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    // const totalItems = await TransPort.countDocuments();


    const skip = (page - 1) * limit;


    const branch = req.params.branch;
    try {
        const transports = await TransPort.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit);
        const response = transports.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));
        const totalItems = transports?.length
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
        branch,
        transferName,
        supplier,
        supplierAddress,
        destination,
        state,
        country,
        pincode,
        phoneNo,
        salesofficePhoneNo,
        salesOneMobileNo,
        transPortHighlits,
        aboutTransport,
        internalRemark,
        transportContractType,
        status
    } = req.body;

    try {
        let transportContract = transportContractType;

       
        if (typeof transportContract === 'string') {
            transportContract = JSON.parse(transportContract);
        }

        const newTransport = new TransPort({ 
            branch,
            transferName,
            supplier,
            supplierAddress,
            destination,
            state,
            country,
            pincode,
            phoneNo,
            salesofficePhoneNo,
            salesOneMobileNo,
            transportContractType:transportContract, 
            transPortHighlits,
            aboutTransport,
            internalRemark,
            status
        });

        const transport = await newTransport.save();

        if (transport) {
            return sendResponse.created(res, 'Transport Added Successfully', transport);
        }
    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
}

const updateTransPort = async (req, res) => {

    const Id = req.params.id;
    const {
        branch,
        transferName,
        supplier,
        supplierAddress,
        destination,
        state,
        country,
        pincode,
        phoneNo,
        salesofficePhoneNo,
        salesOneMobileNo,
        transPortHighlits,
        aboutTransport,
        internalRemark,
        transportContractType,
        status
    } = req.body;

    try {
        const findTransPort = await TransPort.findById(Id);
        if (!findTransPort) {
            return sendResponse.error(res, '', 'TransPort Not Found');
        }

       
        let transportContract = transportContractType;
        if (typeof transportContract === 'string') {
            transportContract = JSON.parse(transportContract);
        }

       
        const fieldsToUpdate = {
            branch,
            transferName,
            supplier,
            supplierAddress,
            destination,
            state,
            country,
            pincode,
            phoneNo,
            salesofficePhoneNo,
            salesOneMobileNo,
            transportContractType: transportContract,
            transPortHighlits,
            aboutTransport,
            internalRemark,
            status
        };

      
        const updatedTransport = await TransPort.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true } 
        );

        if (updatedTransport) {
            return sendResponse.success(res, updatedTransport, 'Transport Updated Successfully');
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
