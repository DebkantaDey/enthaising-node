
const sendResponse = require('../../utils/sendApiResponse');
const Guide = require('../../models/products/ProductGuide');

const guides = async (req, res) => {
    try {

        const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await Guide.countDocuments();


      const skip = (page - 1) * limit;

        const guides = await Guide.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = guides.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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

const branchWiseGuides = async (req, res) => {
    const branch = req.params.branch;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    const totalItems = await Guide.countDocuments();


    const skip = (page - 1) * limit;

    try {
        const guides = await Guide.find({
            branch: { $regex: `^${branch}$`, $options: 'i' } 
        }).sort({ createdAt: -1 }).skip(skip).limit(limit);

        const totalItems = guides.length;

        const response = guides.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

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

const findGuide = async (req, res) => {
    try {
        const Id = req.params.id;
        const guide = await Guide.findById(Id);

        if (!guide) {
            return sendResponse.error(res,'', 'Guide Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(guide.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');

    }
};

const addGuide = async (req, res) => {
 
    let {
        branch,
        title,
        guide_full_name,
        guide_nick_name,
        guide_home_address,
        gender,
        state,
        mobile_no_1,
        mobile_no_2,
        emergency_no,
        destination,
        country,
        pincode,
        googleLocation,
        guide_info,
        guide_speciality,
        about_guide,
        guide_document,
        guide_photos,
        remarks,

    } = req.body;

    console.log('guide_info--', guide_info);
    
// return
    try {
        if (typeof guide_info === 'string') {
            guide_info = JSON.parse(guide_info);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }
        
        const newGuide = new Guide({
            branch,
            title,
            guide_full_name,
            guide_nick_name,
            guide_home_address,
            gender,
            state,
            mobile_no_1,
            mobile_no_2,
            emergency_no,
            destination,
            country,
            pincode,
            googleLocation,
            guide_info: guide_info,
            guide_speciality,
            about_guide,
            guide_document,
            guide_photos,
            remarks,
           
        });

        const guide = await newGuide.save();
        
        if (guide) {
            return sendResponse.created(res, guide, 'Guide Added Successfully');
        }

    } catch (error) {
   
        return sendResponse.error(res, error, 'Failed to Add');
    }
};

const updateGuide = async (req, res) => {
  
    const Id = req.params.id;
    let {
        branch,
        title,
        guide_full_name,
        guide_nick_name,
        guide_home_address,
        gender,
        state,
        mobile_no_1,
        mobile_no_2,
        emergency_no,
        destination,
        country,
        pincode,
        googleLocation,
        guide_info,
        guide_speciality,
        about_guide,
        guide_document,
        guide_photos,
        remarks,
    } = req.body;

    try {

        if (typeof guide_info === 'string') {
            guide_info = JSON.parse(guide_info);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }

        const findGuide = await Guide.findById(Id);
        if (!findGuide) {
            return sendResponse.error(res,'', 'Guide Not Found');
        }
  
        const fieldsToUpdate ={
            branch: branch,
            title: title,
            guide_full_name: guide_full_name,
            guide_nick_name: guide_nick_name,
            guide_home_address: guide_home_address,
            gender: gender,
            state: state,
            mobile_no_1: mobile_no_1,
            mobile_no_2: mobile_no_2,
            emergency_no: emergency_no,
            destination: destination,
            country: country,
            pincode: pincode,
            googleLocation: googleLocation,
            guide_info: guide_info,
            guide_speciality: guide_speciality,
            about_guide: about_guide,
            guide_document: guide_document,
            guide_photos: guide_photos,
            remarks: remarks,
            
        };

        const guide = await Guide.findByIdAndUpdate(
            Id,   
             fieldsToUpdate  ,
            { new: true }
        );
        

        if (guide) {
            return sendResponse.success(res, guide, 'Guide updated successfully');
        } 

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Update');
    }
};

const deleteGuide = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Guide.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Guide Deleted successfully');
        } 
        else {
            return sendResponse.error(res, '', 'Guide not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    addGuide,
    guides,
    branchWiseGuides,
    deleteGuide,
    findGuide,
    updateGuide
};
