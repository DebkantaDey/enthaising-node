
const CryptoJS = require('crypto-js');
const sendResponse = require('../../utils/sendApiResponse');
const BackOffice = require('../../models/Backoffice');
const User = require('../../models/User');
const validateBackoffice = require('../../validator/backofficeValidation');
const dotenv = require('dotenv');
dotenv.config();

const backOffice = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await BackOffice.countDocuments();


      const skip = (page - 1) * limit;

        const backoffices = await BackOffice.find()
        .sort({ createdAt: -1 }) 
        .populate({
            path: 'userId',
            model: 'User',
            select: 'name email phone role status'
        }).skip(skip).limit(limit)

        const filteredBackoffices = backoffices.filter(bo => bo.userId !== null);
        const host = req.headers.host; // Use req.headers.host to get the host

        // Set imglink for each individual object
        const response = filteredBackoffices.map(bo => {
            const boObj = bo.toObject();
            boObj.imglink = boObj.image ? `http://${host}/public/uploads/${boObj.image}` : '';
            return sendResponse.replaceNullWithEmptyString(boObj);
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

const branchWiseBackOffice = async (req, res) => {
    const branch = req.params.branch;
    const page = parseInt(req.query.page, 10) || 1;
      const limit = parseInt(req.query.limit, 10) || 10;

      const totalItems = await BackOffice.countDocuments();


      const skip = (page - 1) * limit;
    try {
        const backoffices = await BackOffice.find({ branch: { $regex: `^${branch}$`, $options: 'i' } })
          .sort({ createdAt: -1 }) 
            .populate({
                path: 'userId',
                model: 'User',
                select: 'name email phone role status'
            }).skip(skip).limit(limit);

        const filteredBackoffices = backoffices.filter(bo => bo.userId !== null);
        const host = req.headers.host; // Use req.headers.host to get the host

        // Set imglink for each individual object
        const response = filteredBackoffices.map(bo => {
            const boObj = bo.toObject();
            boObj.imglink = boObj.image ? `http://${host}/public/uploads/${boObj.image}` : '';
            return sendResponse.replaceNullWithEmptyString(boObj);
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

const findBackOffice = async (req, res) => {
    try {
        const userId = req.params.userId;
        const data = await BackOffice.findOne({ userId: userId }).populate({
            path: 'userId',
            model: 'User',
            select: 'name email phone role status'
        });

        if (!data) return sendResponse.error(res, '', 'Backoffice Not found');

        const host = req.headers.host; // Use req.headers.host to get the host

        const response = sendResponse.replaceNullWithEmptyString(data.toObject());
        response.imglink = response.image ? `http://${host}/public/uploads/${response.image}` : '';

        return sendResponse.success(res, response, '');

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};

const addBackoffice = async (req, res) => {
    // const isValid = validateBackoffice(res, req.body);
    // if (!isValid) return;

    const { name, email, password, role, branch, phone, status } = req.body;

    try {
        const existingEmail = await User.findOne({ email });
        const existingPhone = await User.findOne({ phone });

        if (existingEmail) {
            return res.status(401).json({ error: ' Email Already Exists' });
        }
        if (existingPhone) {
            return res.status(401).json({ error: 'Phone No Already Exists' });
        }

        const hashedPassword = CryptoJS.AES.encrypt(password, process.env.PASS_SEC).toString();
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            role,
            status,
        });
        await newUser.save();

        const image = req.file ? req.file.filename : null;
        const newBackOffice = new BackOffice({
            userId: newUser._id,
            branch,
            image,
        });
        await newBackOffice.save();


        const response = {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            status: newUser.status,
            phone: newUser.phone,
            branch: newBackOffice.branch,
            image

        };

        return sendResponse.success(res, response, 'Backoffice Added Successfully');

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to add');

    }
};

const updateBackoffice = async (req, res) => {
    const { name, branch, phone, status } = req.body;
    const Id = req.params.id;

    try {

        const updateUser = await User.findByIdAndUpdate(
            Id,
            {
                name: name,
                phone: phone,
                status: status

            },
            { new: true }
        );
        const existingBackOffice = await BackOffice.findOne({ userId: Id });

        const newImage = req.file ? req.file.filename : existingBackOffice.image;
        
        const newBackOffice = await BackOffice.findOneAndUpdate(
            { userId: Id },
            {
                branch: branch,
                image: newImage
            },
            { new: true }
        );
        
        if (!newBackOffice) {
            return sendResponse.error(res, '', 'BackOffice record not found');
        }

        const response = {
            id: updateUser._id,
            name: updateUser.name,
            email: updateUser.email,
            role: updateUser.role,
            phone: updateUser.phone
        };

        return sendResponse.success(res, response, 'Backoffice Updated Successfully');
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to update')

    }
};

const deleteBackoffice = async (req, res) => {
    const Id = req.params.id;

    try {
        const user = await User.findByIdAndDelete(Id);

        const backoffice = await BackOffice.findOneAndDelete({ userId: Id });

        if (user && backoffice) {
            return sendResponse.success(res, '', 'BackOffice Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Backoffice not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    branchWiseBackOffice,
    backOffice,
    findBackOffice,
    addBackoffice,
    deleteBackoffice,
    updateBackoffice
}