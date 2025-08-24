

const sendResponse = require('../../utils/sendApiResponse');
const Misc = require('../../models/products/ProductMisc');

const miscs = async (req, res) => {
    try {

      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await Misc.countDocuments();


      const skip = (page - 1) * limit;

        const misc = await Misc.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = misc.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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


const branchWiseMics = async (req, res) => {
    const branch= req.params.branch;
    const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await Misc.countDocuments();


      const skip = (page - 1) * limit;
     try {
         const misc = await Misc.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit);
         const response = misc.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));
 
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
 
const findMisc = async (req, res) => {
    try {
        const Id = req.params.id;
        const misc = await Misc.findById(Id);

        if (!misc) {
            return sendResponse.error(res, '', 'Misc Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(misc.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong'); // Ensure to send only the error
    }
};

const addMisc = async (req, res) => {

    const {
         branch,
         name,
         category,
         customers,
         travelers,
         meal,
         price,
         tourCity,
         remarks,
         date,
         status,
    } = req.body;

    try {
       
        const newMisc = new Misc({
            branch,
         name,
         category,
         customers,
         travelers,
         meal,
         price,
         tourCity,
         remarks,
         date,
         status,
        });

        const misc = await newMisc.save();
  
        if (misc) {
            return sendResponse.created(res, 'Misc Added Successfully');
        }

    } catch (error) {
        
        return sendResponse.error(res, error, 'Failed to Add');
    }
};

const updateMisc = async (req, res) => {

    const Id = req.params.id;
    const {
        branch,
         name,
         category,
         customers,
         travelers,
         meal,
         price,
         tourCity,
         remarks,
         date,
         status,

    } = req.body;

    try {
        const findMisc = await Misc.findById(Id);
        if (!findMisc) {
            return sendResponse.error(res,'', 'Misc Not Found');
        }

        const fieldsToUpdate ={
            branch: branch,
            name: name,
            category: category,
            customers: customers,
            travelers: travelers,
            meal: meal,
            price: price,
            tourCity: tourCity,
            remarks: remarks,
            date: date,
            status: status
        }
   

        const misc = await Misc.findByIdAndUpdate(
            Id,
            
             fieldsToUpdate
            ,
            { new: true }
        );
  
        if (misc) {
            return sendResponse.success(res, misc, 'Misc updated successfully');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');
    }
};

const deleteMisc = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Misc.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Misc deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Misc not found');
        }
    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};


module.exports = {
    addMisc,
    branchWiseMics,
    miscs,
    deleteMisc,
    findMisc,
    updateMisc
};

 
 

    


    



 