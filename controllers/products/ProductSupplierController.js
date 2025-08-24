
const Supplier = require('../../models/products/ProductSupplier');
const sendResponse = require('../../utils/sendApiResponse');

const supplier = async (req, res) => {
    try {

        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
  
        const totalItems = await Supplier.countDocuments();
  
  
        const skip = (page - 1) * limit;

        const suppliers = await Supplier.find().sort({ createdAt: -1 }).skip(skip).limit(limit)

        // Process the response to replace null with empty strings
        const response = suppliers.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        // Check if there is any data found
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

        // Return the response with the populated and filtered data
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

const branchWiseSupplier = async (req, res) => {

    const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
  
        const totalItems = await Supplier.countDocuments();
  
  
        const skip = (page - 1) * limit;

    const branch = req.params.branch;
    try {

        const suppliers = await Supplier.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit)

        const response = suppliers.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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

const findSupplier = async (req, res) => {
    try {
        console.log('reach--', req.params.id);
        
        const Id = req.params.id;
        const data = await Supplier.findById(Id);

        if (!data) return sendResponse.error(res, '', 'Supplier Not found')

        const response = sendResponse.replaceNullWithEmptyString(data.toObject());
        return sendResponse.success(res, response, '');
    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong')

    }
}

const addSupplier = async (req, res) => {
    // const isValid = validateAgent(res, req.body);
    // if (!isValid) return;

    const {  branch,
        name,
        email,
        phone,
        companyName,
        fax,
        nationality,
        address,
        state,
        city,
        vat,
        zip } = req.body;

    try {
        const existingEmail = await Supplier.findOne({ email });
        const existingPhone = await Supplier.findOne({ phone });

        if (existingEmail) {
            return res.status(401).json({ error: 'Email Already Exists' });
        }
        if (existingPhone) {
            return res.status(401).json({ error: 'Phone No Already Exists' });
        }
        const newSupplier = new Supplier({
            branch,
            name,
            email,
            phone,
            companyName,
            fax,
            nationality,
            address,
            state,
            city,
            vat,
            zip
        });
        await newSupplier.save();


        const response = {
            id: newSupplier._id,
            name: newSupplier.name,
            email: newSupplier.email,
            phone: newSupplier.phone,
            branch: newSupplier.branch,
        
        };

        return sendResponse.success(res, response, 'Supplier Added Successfully');

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to add');

    }
};

const updateSupplier = async (req, res) => {
   const{ 
          branch,
          name,
          email,
          phone,
          companyName,
          fax,
          nationality,
          address,
          state,
          city,
          vat,
          zip 
        } = req.body;
    
        const Id = req.params.id;

    try {

        const updateSupplier = await Supplier.findByIdAndUpdate(
            Id,
            {
                branch: branch,
                name: name,
                email: email,
                phone: phone,
                companyName: companyName,
                fax: fax,
                nationality: nationality,
                address: address,
                state: state,
                city: city,
                vat: vat,
                zip: zip
            },
            { new: true }
        );


        if (!updateSupplier) {
            return sendResponse.error(res, '', 'Supplier record not found');
        }

        const response = {
            id: updateSupplier._id,
            name: updateSupplier.name,
            email: updateSupplier.email,
            phone: updateSupplier.phone,
        };

        return sendResponse.success(res, response, 'Supplier Updated Successfully');
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to update')

    }
};

const deleteSupplier = async (req, res) => {
    const Id = req.params.id;

    try {
        const supplier = await Supplier.findByIdAndDelete(Id);

        if (supplier) {
            return sendResponse.success(res, '', 'Supplier Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Supplier not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    branchWiseSupplier,
    supplier,
    findSupplier,
    addSupplier,
    deleteSupplier,
    updateSupplier
}