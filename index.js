const express = require('express');
const app = express();
const dotenv = require('dotenv');
// const { connectRedis } = require("./utils/redisClient");
const routes = require('./routes/routes');
const nodemailer = require('nodemailer');
const OTP = require('./models/OTP');

const connectDB = require('./config/dbConfig');
connectDB();
// connectRedis();

dotenv.config();
const cookieParser = require('cookie-parser');

// Use cookie-parser middleware
app.use(cookieParser());

const cors = require('cors');
app.use(cors({
    origin: "*",
    methods: 'GET, POST, PUT, DELETE, PATCH, HEAD',
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (!process.env.PASS_SEC || !process.env.JWT_SECRET) {
    console.error('Missing required environmental variables. Please check your .env file.');
    process.exit(1);
}

app.use('/public/uploads', express.static('public/uploads'));

// Use the routes from routes/index.js
app.use('/api', routes);

const User = require('./models/User');
app.get('/api/check-db', async (req, res) => {
    try {
        await connectDB();
        const users = await User.find();
        // Remove the password field from each user
        const sanitizedUsers = users.map(user => {
            const userObj = user.toObject(); // Convert Mongoose document to a plain JavaScript object
            delete userObj.password; // Remove the password field
            return userObj;
        });

        // Return the sanitized user data
        return res.status(200).json({
            data: sanitizedUsers,
            success: true,
            message: 'Database connected successfully',
        });
    } catch (err) {
        console.error('Database connection error:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Failed to connect to the database. Please check the connection and try again.',
            error: err,
        });
    }
});

app.get('/send-email', (req, res) => {
    const otp = Math.floor(100000 + Math.random() * 900000);
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });

    let mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'debkanta@dotlinkertech.com',
        subject: 'Test Email from Node.js',
        text: `Verify this OTP ${otp}`,
    };

    OTP.create({
        email: 'debkanta@dotlinkertech.com',
        otp: otp,
        otp_expiry: new Date(Date.now() + 1000 * 60 * 5), // 5 minutes from now
    });

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log(error);
        }
        console.log('Email sent: ' + info.response);
        return res.json('Email sent: ' + info.response);
    });
});

app.post('/api/verify-otp/:email/:otp', async (req, res) => {
    const { email, otp } = req.params
    const otpData = await OTP.findOne({ email: email, otp: otp });
    if (!otpData) {
        return res.status(400).json({ message: 'Invalid OTP' });
    }
    if (otpData.otp_expiry < Date.now()) {
        return res.status(400).json({ message: 'OTP expired' });
    }
    return res.status(200).json({ message: 'OTP verified' });
});

const PORT = 50012;
app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});
