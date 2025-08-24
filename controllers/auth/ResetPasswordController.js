const CryptoJS = require('crypto-js');
const User = require('../../models/User');
const nodemailer = require('nodemailer');
const ResetToken = require('../../models/ResetToken');
const sendResponse = require('../../utils/sendApiResponse');

const sendForgotPasswordEmail = async (req, res) => {
    const email = req.body.email;

    if (!email) {
        return sendResponse.validationError(res, [{ msg: 'Email address is required', param: 'email' }]);
    }

    const foundUser = await User.findOne({ email });

    if (!foundUser) {
        return sendResponse.validationError(res, [{ msg: 'Email address does not exist', param: 'email' }]);
    }

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // Use `true` for port 465, `false` for all other ports      
        auth: {
            user: 'testimga303@gmail.com', // Your email address
            pass: 'eehhckjkofdmgdon' // Your email password
        }
    });

    function generateToken() {
        return Math.random().toString(36).substr(2) + Math.random().toString(36).substr(2);
    }

    const resetToken = generateToken();
    const resetLink = `https://dotlinkertech.com/reset-password?token=${resetToken}`;

    const mailOptions = {
        from: 'testimga303@gmail.com',
        to: email,
        subject: 'Reset Your Password',
        text: `Hello,\n\nTo reset your password, please click on the following link:\n\n${resetLink}\n\nIf you did not request this, please ignore this email.\n`,
    };

    try {
        await transporter.sendMail(mailOptions);
        const saveToken = new ResetToken({ email, token: resetToken });
        await saveToken.save();

        return sendResponse.success(res, null, 'Forgot password email sent successfully');
    } catch (error) {
        console.error('Error occurred:', error);
        return sendResponse.error(res, error, 'Error sending forgot password email');
    }
}

const resetPassword = async (req, res) => {
    const { token, password, c_password } = req.body;

    if (!password) {
        return sendResponse.validationError(res, [{ msg: 'Password field is required.', param: 'password' }]);
    }
    if (!c_password) {
        return sendResponse.validationError(res, [{ msg: 'Confirm Password field is required.', param: 'c_password' }]);
    }
    if (password !== c_password) {
        return sendResponse.validationError(res, [{ msg: 'Confirm Password does not match.', param: 'c_password' }]);
    }

    try {
        const checkToken = await ResetToken.findOne({ token });
        if (!checkToken) {
            return sendResponse.validationError(res, [{ msg: 'Invalid Token', param: 'token' }]);
        }

        await ResetToken.deleteOne({ token });

        const hashedPassword = CryptoJS.AES.encrypt(password, process.env.PASS_SEC).toString();

        const user = await User.findOneAndUpdate(
            { email: checkToken.email },
            { password: hashedPassword },
            { new: true }
        );

        if (!user) {
            return sendResponse.error(res, new Error('User not found'), 'User not found');
        }

        return sendResponse.success(res, null, 'Password Reset Successfully');
    } catch (error) {
        console.error('Error resetting password:', error);
        return sendResponse.error(res, error, 'Internal Server Error');
    }
};



module.exports = { sendForgotPasswordEmail, resetPassword }