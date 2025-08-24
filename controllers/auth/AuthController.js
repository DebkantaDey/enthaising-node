const CryptoJS = require('crypto-js');
const sendResponse = require('../../utils/sendApiResponse');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const Token = require('../../models/Token');
const BackOffice = require('../../models/Backoffice');
const { body, validationResult } = require('express-validator');
const dotenv = require('dotenv');
dotenv.config();

const loginValidationMiddleware = [
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').notEmpty().withMessage('Password is required'),
];


const login = async (req, res) => {

    await Promise.all(loginValidationMiddleware.map(validation => validation.run(req)));
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {

        const user = await User.findOne({ email: email });    

       
        if (!user) {
            return sendResponse.Unauthorized(res, user, 'Wrong Credentials')

        }
        const decryptedPassword = CryptoJS.AES.decrypt(user.password, process.env.PASS_SEC).toString(CryptoJS.enc.Utf8);

        if (decryptedPassword != password) {
            return sendResponse.Unauthorized(res, '', 'Wrong Credential')

        } 
        if (user.status == 0) {
            return sendResponse.Unauthorized(res, '', "You Aren't Approved By the Admin")
        }

        const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '3d' });

        // Save the token in the database
        const newToken = new Token({
            userId: user._id,
            token: accessToken,
            expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 day from now
        });

        const token = await newToken.save();
        
        const response = {
            id: user._id,
            role: user.role,
            email: user.email,
            accessToken
        };
        if (token) {
            return sendResponse.success(res, response, 'Successfully Login');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Something Went Wrong')
    }
};
const logout = async (req, res) => {
    try {
        // Extract the token from the request (assuming it's in the Authorization header)
        const authHeader = req.headers['authorization'];
        if (!authHeader) {

            return sendResponse.error(res, '', 'Authorization header is missing');

        }
        const token = authHeader.split(' ')[1];

        const logout = await Token.deleteOne({ token: token });

        if (logout) {

            return sendResponse.success(res, '', 'Successsfully Logout');
        }


    } catch (error) {

        return sendResponse.error(res, errro, 'something went Wrong');

    }
};

const currentUser = async (req, res) => {
    try {
        const user = req.user;

        const foundUser = await User.findById(user.id);

        if (!foundUser) {
            return res.status(404).json({ error: "User Not Found" });
        }

        const host = req.get('host');

        if (foundUser.role == '2') {
            const data = await BackOffice.find({ userId: foundUser._id });

            const userData = await BackOffice.populate(data, [
                { path: 'userId' }
            ]);

            const response = userData.map(user => {
                // Convert to plain object
                const userObj = user.toObject();
                
                // Remove the password field from the populated userId
                if (userObj.userId && userObj.userId.password) {
                    delete userObj.userId.password;
                }

                // Add image link
                userObj.imagelink = userObj.image ? `http://${host}/public/uploads/backoffice/${userObj.image}` : '';

                // Replace null with empty strings
                return sendResponse.replaceNullWithEmptyString(userObj);
            });

            return sendResponse.success(res, response, '');
        } else if (foundUser.role == '1') {
            const userObj = foundUser.toObject();

            // Remove the password field
            const { password, ...userWithoutPassword } = userObj;

            return sendResponse.success(res, userWithoutPassword, '');
        } else {
            return sendResponse.Unauthorized(res, '', 'Unauthorized');
        }
    } catch (error) {
        return sendResponse.error(res, error);
    }
};



module.exports = {
    login, currentUser, logout
};
