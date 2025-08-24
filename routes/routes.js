// routes/routes.js
const express = require('express');
const router = express.Router();

const adminRoute = require('./admin/admin');
const authRoute = require('./auth/auth');
const backofficeRoute = require('./admin/backoffice');
const resetPasswordRoute = require('./password/resetPassword');

const flightRoute = require('./flight');
const hotelRoute = require('./hotel');
const tourRoute = require('./tour');
const transportRoute = require('./transport');
const mealRoute = require('./meal');
const eventRoute = require('./event');
const guideRoute = require('./guide');
const miscRoute = require('./misc');
const agentProductRoute = require('./products/productAgent');
const supplierProductRoute = require('./products/productSupplier');
const hotelProductRoute = require('./products/productHotel');
const tourProductRoute = require('./products/productTour');
const transportProductRoute = require('./products/productTransport');
const mealProductRoute = require('./products/productMeal');
const eventProductRoute = require('./products/productEvent');
const guideProductRoute = require('./products/productGuide');
const miscProductRoute = require('./products/productMisc');
const invoiceFinanceRoute = require('./finance/invoice');
const paymentFinanceRoute = require('./finance/payment');
const bookingRoute = require('./booking');
const costingRoute = require('./finance/costing');
const costingTableRoute = require('./finance/costingTable');


const notificationRoute = require('./notification/notification');
const supportRoute = require('./support');

const googlePlaceRoute = require('./googlePlace');
const agodaHotelRoute = require('./agodaHotel');

// Define your routes
router.use('/admin', adminRoute);

router.use('/backoffice', backofficeRoute);
router.use('/auth', authRoute);
router.use('/password', resetPasswordRoute);


router.use('/flight', flightRoute);
router.use('/hotel', hotelRoute);
router.use('/tour', tourRoute);
router.use('/transport', transportRoute);
router.use('/meal', mealRoute);
router.use('/event', eventRoute);
router.use('/guide', guideRoute);
router.use('/misc', miscRoute);

// Product routes
router.use('/products/agent', agentProductRoute);
router.use('/products/supplier', supplierProductRoute);
router.use('/products/hotel', hotelProductRoute);
router.use('/products/tour', tourProductRoute);
router.use('/products/transport', transportProductRoute);
router.use('/products/meal', mealProductRoute);
router.use('/products/event', eventProductRoute);
router.use('/products/guide', guideProductRoute);
router.use('/products/misc', miscProductRoute);

// Finance routes
router.use('/finance/invoice', invoiceFinanceRoute);
router.use('/finance/payment', paymentFinanceRoute);

//Notification Routes
router.use('/notification', notificationRoute);

//Booking Routes
router.use('/booking', bookingRoute);


//Costing Routes
router.use('/costing', costingRoute);
router.use('/costing-table', costingTableRoute);


//Support Routes
router.use('/support', supportRoute);

//Hotels and places
router.use('/google-place', googlePlaceRoute);
router.use('/agoda-hotel', agodaHotelRoute);


module.exports = router;
