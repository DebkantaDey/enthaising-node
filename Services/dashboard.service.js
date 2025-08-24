// const { cache } = require("../utils/redisClient");
const Invoice = require("../models/finance/Invoice");
const Payments = require("../models/finance/payments");
const Booking = require("../models/Booking");
const Costing = require("../models/Costing");

async function getInvoicesStats(branch, filter) {
  // const cacheKey = `dashboard:${branch}:${filter}:${value}`;
  // const cached = await cache.get(cacheKey);
  // if (cached) {
  //   console.log("📦 Returned from cache");
  //   return cached;
  // }

  try {
    const currentYear = new Date().getFullYear();
    const lastYear = currentYear - 1;

    const startOfYear = (year) => new Date(`${year}-01-01T00:00:00Z`);
    const endOfYear = (year) => new Date(`${year}-12-31T23:59:59Z`);

    const [totals, currentStats, previousStats] = await Promise.all([
      Invoice.aggregate([
        {
          $match: {
            branch: branch,
          },
        },
        {
          $group: {
            _id: null,
            totalInvoices: { $sum: 1 },
            totalAmount: { $sum: "$totalAmount" },
          },
        },
      ]),
      Invoice.aggregate([
        {
          $match: {
            branch: branch,
            date: {
              $gte: startOfYear(currentYear),
              $lte: endOfYear(currentYear),
            },
          },
        },
        {
          $group: {
            _id: null,
            currentYearAmount: { $sum: "$totalAmount" },
          },
        },
      ]),
      Invoice.aggregate([
        {
          $match: {
            branch: branch,
            date: { $gte: startOfYear(lastYear), $lte: endOfYear(lastYear) },
          },
        },
        {
          $group: {
            _id: null,
            lastYearAmount: { $sum: "$totalAmount" },
          },
        },
      ]),
    ]);

    const total = totals[0] || { totalInvoices: 0, totalAmount: 0 };
    const thisYearAmount = currentStats[0]?.currentYearAmount || 0;
    const lastYearAmount = previousStats[0]?.lastYearAmount || 0;

    const difference = thisYearAmount - lastYearAmount;
    const percentageChange =
      lastYearAmount === 0
        ? 100
        : ((difference / lastYearAmount) * 100).toFixed(2);

    const result = {
      totalInvoices: total.totalInvoices,
      totalAmount: total.totalAmount,
      thisYearAmount,
      lastYearAmount,
      difference,
      percentageChange: `${percentageChange}%`,
    };

    console.log(result);

    return result;
  } catch (error) {}
}
async function getPaymentsStats(branch, filter) {
  try {
    const [results] = await Promise.all([
      Payments.aggregate([
        {
          $match: {
            branch: branch,
          },
        },
        {
          $group: {
            _id: "$status",
            total: { $sum: 1 },
            amount: { $sum: "$totalAmount" },
          },
        },
        {
          $project: {
            _id: 1,
            total: 1,
            amount: { $round: ["$amount", 2] },
          },
        },
      ]),
    ]);
    const defaultStatuses = ["Pending", "Received"];

    // Initialize with zero values
    const statusSummary = {};
    defaultStatuses.forEach((status) => {
      statusSummary[status] = {
        total: 0,
        amount: 0,
      };
    });

    results.forEach((item) => {
      statusSummary[item._id] = {
        total: item.total,
        amount: item.amount,
      };
    });

    // const result = {
    //   Pending: Pending,
    //   Received: Received,
    // };

    return statusSummary;
  } catch (error) {
    console.log(error);
    return error;
  }
}

async function getUpcomingBookingData(branch, filter) {
  try {
    const results = await Booking.aggregate([
      {
        $match: {
          branch: branch,
          status: "Booked",
          arrivalDate: { $gte: new Date() },
        },
      },
      {
        $sort: {
          arrivalDate: 1,
        },
      },
      {
        $limit: 5,
      },
      {
        $project: {
          _id: 1,
          agentName: 1,
          arrivalDate: 1,
          bookingId: 1,
          branch: 1,
          clientName: 1,
        },
      },
    ]);
    return results;
  } catch (error) {
    console.log(error);
    return error;
  }
}

async function getPaymentsData(branch, filter) {
  try {

    const [upcoming, pending] = await Promise.all([
      Payments.aggregate([
        {
          $match: {
            branch: branch,
            status: "Pending",
            date: { $gte: new Date() },
          },
        },
        {
          $sort: {
            date: 1,
          },
        },
        {
          $limit: 5,
        },
        {
          $project: {
            _id: 1,
            customer_name: 1,
            totalAmount: 1,
            date: 1,
          },
        },
      ]),
      Payments.aggregate([
        {
          $match: {
            branch: branch,
            status: "Pending",
            date: { $lt: new Date() },
          },
        },
        {
          $sort: {
            date: -1,
          },
        },
        {
          $limit: 5,
        },
        {
          $project: {
            _id: 1,
            customer_name: 1,
            totalAmount: 1,
            date: 1,
          },
        },
      ]),
    ]);

    return [upcoming, pending];
  } catch (error) {
    console.log(error);
    return error;
  }
}
async function getChartStats(branch, filter) {
  try {
    console.log("getChartStats--branch--", branch);

    const [costings, bookings] = await Promise.all([
      Costing.aggregate([
        {
          $match: {
            branch: branch,
          },
        },
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          }
        },
      ]),
      Booking.aggregate([
        {
          $match: {
            branch: branch,
          },
        },
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          }
        },
      ])
    ]);
    const costingDefaultStatuses = ["Pending", "Approved", "Rejected"];
    const bookingDefaultStatuses = ["New", "Booked", "Pending", "Canceled", "Available", "Not Available"];

    const formattedCosting = costingDefaultStatuses.reduce((acc, status) => {
      const found = costings.find(item => item._id === status);
      acc[status] = found ? found.count : 0;
      return acc;
    }, {});

    const formattedBooking = bookingDefaultStatuses.reduce((acc, status) => {
      const found = bookings.find(item => item._id === status);
      acc[status] = found ? found.count : 0;
      return acc;
    }, {});

    return [formattedCosting, formattedBooking];
  } catch (error) {
    console.log(error);
    return error;
  }
}

module.exports = {
  getInvoicesStats,
  getPaymentsStats,
  getUpcomingBookingData,
  getPaymentsData,
  getChartStats,
};
