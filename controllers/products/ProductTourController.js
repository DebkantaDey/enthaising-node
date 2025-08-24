
const Tour = require('../../models/products/ProductTour');
const sendResponse = require('../../utils/sendApiResponse');

const tours = async (req, res) => {

    try {

      const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await Tour.countDocuments();


      const skip = (page - 1) * limit;

      const host = req.get('host');  // Get the host dynamically


        const tours = await Tour.find().sort({ createdAt: -1 }).skip(skip).limit(limit)
        const response = tours.map(data => {
            const tourData = data.toObject();

            tourData.uploadTourPresentationLink = tourData.uploadTourPresentation 
                ? `https://enthbackend.dotlinkertech.com/public/uploads/tours/${tourData.uploadTourPresentation}` 
                : '';

        
            tourData.tourPhotosLink = tourData.tourPhotos.map(photo => 
                `https://enthbackend.dotlinkertech.com/public/uploads/tours/${photo}`
            );

             if(typeof tourData?.tourContract[0]?.operatingDays == 'object'){
                let days = tourData?.tourContract[0]?.operatingDays
                
                // tourData.openingDays = Object.entries(days).filter(([day,isOpen]) => isOpen === true)
                tourData.openingDays = Object.entries(days).filter(([day,isOpen]) => isOpen === true).map(([day]) => day);
                tourData.closedDays = Object.entries(days).filter(([day,isOpen]) => isOpen === false).map(([day]) => day);
             }else{
                tourData.openingDays = "No data"
                tourData.closedDays = "No data"
             }

            return sendResponse.replaceNullWithEmptyString(tourData); // Replace nulls with empty strings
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

        return sendResponse.success(res, {
          items: response,
          totalItems,
          totalPages,
          itemsPerPage: limit,
          currentPage: page,
        })

    } catch (error) {

        return sendResponse.error(res, error, 'something went wrong');
    }
}

const branchWiseTours = async (req, res) => {
    const branch = req.params.branch;
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;

        const totalItems = await Tour.countDocuments({ 
            branch: { $regex: `^${branch}$`, $options: 'i' } 
        });

        const skip = (page - 1) * limit;
        const host = req.get('host'); 
        
        const tours = await Tour.find({   
            branch: { $regex: `^${branch}$`, $options: 'i' }
        }).sort({ createdAt: -1 }).skip(skip).limit(limit);

        const response = tours.map(data => {
            const tourData = data.toObject();

         
            tourData.uploadTourPresentationLink = tourData.uploadTourPresentation 
                ? `https://${host}/public/uploads/tours/${tourData.uploadTourPresentation}` 
                : '';

        
            tourData.tourPhotosLink = tourData.tourPhotos.map(photo => 
                `https://${host}/public/uploads/tours/${photo}`
            );

            return sendResponse.replaceNullWithEmptyString(tourData); 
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

        return sendResponse.success(res, {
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


const findTour = async (req, res) => {
    try {
        const Id = req.params.id;
        const tour = await Tour.findById(Id);

        if (!tour) {
            return sendResponse.error(res, '', 'Tour Not Found');
        }

        const host = req.get('host');

        const tourData = tour.toObject();


        tourData.uploadTourPresentationLink = tourData.uploadTourPresentation 
        ? `https://enthbackend.dotlinkertech.com/public/uploads/tours/${tourData.uploadTourPresentation}` 
        : '';

        tourData.tourPhotosLink = tourData.tourPhotos.map(photo => 
            `https://enthbackend.dotlinkertech.com/public/uploads/tours/${photo}`
        );


        
        
        const response = sendResponse.replaceNullWithEmptyString(tourData);

        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to find'); 
    }
};

const addTour = async (req, res) => {
    let {
        branch,
        tourProducts,
        tourHighlites,
        aboutTour,
        internalRemark,
        googleLocation,
        tourContract
    } = req.body;

    try {

        if (typeof tourProducts === 'string') {
            tourProducts = JSON.parse(tourProducts);
        }
        
        if (typeof tourContract === 'string') {
      
            tourContract = JSON.parse(tourContract);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }

        const tourPhotos = req.files && req.files['tourPhotos'] 
        ? req.files['tourPhotos'].map(file => file.filename)
        : [];
    
    const uploadTourPresentation = req.files && req.files['uploadTourPresentation'] 
        ? req.files['uploadTourPresentation'][0].filename 
        : '';
    
        const newTour = new Tour({
            branch,
            tourProducts,
            tourContract,  
            tourHighlites,
            tourPhotos,  
            aboutTour,
            internalRemark,
            uploadTourPresentation,
            googleLocation,
        });

        const tour = await newTour.save();

        if (tour) {
            return sendResponse.created(res, 'Tour Added Successfully', tour);
        }

    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
};

const updateTour = async (req, res) => {
    const Id = req.params.id;
    let {
        branch,
        tourProducts,
        tourHighlites,
        aboutTour,
        internalRemark,
        googleLocation,
        tourContract
    } = req.body;

    try {

        console.log('tourContract before-typeof-',typeof tourContract);
        console.log('tourContract before-length-',tourContract.length);

        const findTour = await Tour.findById(Id);
        if (!findTour) {
            return sendResponse.error(res, '', 'Tour Not Found');
        }

        if (typeof tourProducts === 'string') {
            tourProducts = JSON.parse(tourProducts);
        }
        
        if (typeof tourContract === 'string') {
      
            tourContract = JSON.parse(tourContract);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }

      
        const tourPhotos = req.files && req.files['tourPhotos'] 
        ? req.files['tourPhotos'].map(file => file.filename) 
        : [];
    
       const uploadTourPresentation = req.files && req.files['uploadTourPresentation'] 
          ? req.files['uploadTourPresentation'][0].filename 
          : '';
        
        console.log('tourContract before--',tourContract);
        console.log('tourContract before-length-',tourContract.length);
        
        // tourContract = tourContract && tourContract.length > 0 ? tourContract : findTour.tourContract;

        // console.log('tourContract after--',tourContract);

        const fieldsToUpdate = {
            branch: branch || findTour.branch,
            tourProducts: tourProducts || findTour.tourProducts,
            tourContract: tourContract || findTour.tourContract,  
            tourHighlites: tourHighlites || findTour.tourHighlites,
            aboutTour: aboutTour || findTour.aboutTour,
            internalRemark: internalRemark || findTour.internalRemark,
            googleLocation: googleLocation || findTour.googleLocation,
            tourPhotos: tourPhotos.length > 0 ? tourPhotos : findTour.tourPhotos,  
            uploadTourPresentation: uploadTourPresentation || findTour.uploadTourPresentation,
        };

     
        const tour = await Tour.findByIdAndUpdate(
            Id,
            fieldsToUpdate,
            { new: true }  
        );

        if (tour) {
            return sendResponse.success(res, tour, 'Tour Updated Successfully');
        }

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Update');
    }
};

const deleteTour = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Tour.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Tour Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Tour not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');

    }
};


module.exports = {
    addTour,
    branchWiseTours,
    tours,
    findTour,
    deleteTour,
    updateTour
};