const Meal = require('../../models/products/ProductMeal');
const sendResponse = require('../../utils/sendApiResponse');

const meals = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const totalItems = await Meal.countDocuments();
        const skip = (page - 1) * limit;

        const meals = await Meal.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
        
        const response = meals.map(data => {
            const mealData = data.toObject();
            mealData.uploadTourPresentationLink = mealData.uploadTourPresentation 
                ? `https://enthbackend.dotlinkertech.com/public/uploads/meals/${mealData.uploadTourPresentation}` 
                : '';

            mealData.mealPhotosLink = Array.isArray(mealData.mealPhotos) 
                ? mealData.mealPhotos.map(photo => `https://enthbackend.dotlinkertech.com/public/uploads/meals/${photo}`) 
                : [];

            return sendResponse.replaceNullWithEmptyString(mealData);
        });

        return sendResponse.success(res, {
            items: response,
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            itemsPerPage: limit,
            currentPage: page,
        });
    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
};

// Find Meal by Branch
const branchWiseMeal = async (req, res) => {
    const branch = req.params.branch;
    try {
        // const meals = await Meal.find({
        //     branch: { $regex: `^${branch}$`, $options: 'i' }
        // }).sort({ createdAt: -1 });

        const meals = await Meal.aggregate([
            {
                $match: { 
                    branch:{ $regex: `^${branch}$`, $options: 'i'}
                }
            },
            {
                $lookup: {
                    from: 'supplier',
                    localField: 'mealProducts.supplier',
                    foreignField: '_id',
                    pipeline: [{
                        $project: {name: 1, email: 1, id: 1}
                    }],
                    as:'supplierDetails'
                }
            },
            {
                $unwind: {
                  path: '$supplierDetails',
                  preserveNullAndEmptyArrays: true,
                },
            },
            {
                $sort: {
                  _id: -1,
                },
              },
        ])

        console.log('meals--',meals);
        

        const response = meals.map(data => {
            data.uploadMealPresentationLink = data.uploadMealPresentation 
                ? `https://${req.get('host')}/public/uploads/meals/${data.uploadMealPresentation}` 
                : '';
            return sendResponse.replaceNullWithEmptyString(data);
        });

        return sendResponse.success(res, { items: response });
    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
};


const findMeal = async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);
        if (!meal) return sendResponse.error(res, '', 'Meal Not Found');

        const mealData = meal.toObject();
        mealData.uploadTourPresentationLink = mealData.uploadTourPresentation 
            ? `https://enthbackend.dotlinkertech.com/public/uploads/meals/${mealData.uploadTourPresentation}` 
            : '';

        return sendResponse.success(res, sendResponse.replaceNullWithEmptyString(mealData));
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to find');
    }
};
const addMeal = async (req, res) => {
    try {
        const mealPhotos = req.files?.['restaurantPhotos']?.map(file => file.filename) || [];
        const uploadMealPresentation = req.files?.['uploadMealPresentation']?.[0]?.filename || '';

        let {
            branch,
            mealProducts,
            mealContract,
            restaurantHighlites,
            aboutRestaurant,
            internalRemark,
            googleLocation,
        } = req.body;
    
        if (typeof mealProducts === 'string') {
            mealProducts = JSON.parse(mealProducts);
        }
        if (typeof mealContract === 'string') {
            mealContract = JSON.parse(mealContract);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }


        const newMeal = new Meal({
            branch,
            mealProducts:mealProducts,
            mealContract:mealContract,
            aboutRestaurant,
            restaurantHighlites,
            internalRemark,
            restaurantPhotos: mealPhotos,
            uploadMealPresentation,
            googleLocation,
        });

        const response = await newMeal.save();
        return sendResponse.created(res, response, 'Meal Added Successfully');
    } catch (error) {
        return sendResponse.error(res, error, 'Something went wrong');
    }
};


const updateMeal = async (req, res) => {

    const Id = req.params.id;
    let {
        branch,
        mealProducts,
        mealContract,
        restaurantHighlites,
        aboutRestaurant,
        internalRemark,
        googleLocation,
    } = req.body;

    try {
        const mealPhotos = req.files?.['restaurantPhotos']?.map(file => file.filename) || [];
        const uploadMealPresentation = req.files?.['uploadMealPresentation']?.[0]?.filename || '';

    
        if (typeof mealProducts === 'string') {
            mealProducts = JSON.parse(mealProducts);
        }
        if (typeof mealContract === 'string') {
            mealContract = JSON.parse(mealContract);
        }
        if (typeof googleLocation === 'string') {
      
            googleLocation = JSON.parse(googleLocation);
        }


        const findMeal = await Meal.findById(Id);
        if (!findMeal) {
            return sendResponse.error(res,'', 'Meal Not Found');
        }

        const fieldsToUpdate = {
            branch,
            mealProducts:mealProducts,
            mealContract:mealContract,
            aboutRestaurant,
            restaurantHighlites,
            internalRemark,
            restaurantPhotos: mealPhotos,
            uploadMealPresentation,
            googleLocation,
        };

        const meal = await Meal.findByIdAndUpdate(Id, fieldsToUpdate, { new: true });
        if (!meal) return sendResponse.error(res, '', 'Meal Not Found');
        return sendResponse.success(res, meal, 'Meal Updated Successfully');
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to Update');
    }
};


const deleteMeal = async (req, res) => {
    const Id = req.params.id;

    try {
        const result = await Meal.findByIdAndDelete(Id);

        if (result) {
            return sendResponse.success(res, '', 'Meal deleted successfully');
        } else {
            return sendResponse.error(res, '', 'Meal not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    meals,
    branchWiseMeal,
    findMeal,
    addMeal,
    updateMeal,
    deleteMeal
}
