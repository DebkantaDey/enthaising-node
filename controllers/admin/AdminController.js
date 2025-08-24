const Invoice = require("../../models/finance/Invoice.js");
const sendResponse = require("../../utils/sendApiResponse");
const {
  getInvoicesStats,
  getPaymentsStats,
  getUpcomingBookingData,
  getPaymentsData,
  getChartStats
} = require("../../Services/dashboard.service");

const dashboarddd = async (req, res) => {
  try {
    // Get today's date without the time part
    const today = new Date().setHours(0, 0, 0, 0);

    // Helper function to convert date string to Date object
    const parseDate = (dateStr) => {
      // Support both MM/DD/YYYY and YYYY-MM-DD formats
      if (dateStr.includes("/")) {
        const [month, day, year] = dateStr.split("/").map(Number);
        return new Date(year, month - 1, day);
      } else {
        return new Date(dateStr);
      }
    };

    // Fetch all invoices
    const invoices = await Invoice.find({ status: "Unpaid" });

    // Filter invoices for upcoming and delayed payments
    const upcomingPayments = invoices.filter((invoice) => {
      const invoiceDate = parseDate(invoice.date);
      return invoiceDate > today;
    });

    const pendingPayments = invoices.filter((invoice) => {
      const invoiceDate = parseDate(invoice.date);
      return invoiceDate < today;
    });

    // Set imglink for each individual object in both upcoming and delayed payments

    const response = {
      upcomingPayments: upcomingPayments.map((upcomingPayment) =>
        sendResponse.replaceNullWithEmptyString(upcomingPayment)
      ),
      pendingPayments: pendingPayments.map((pendingPayment) =>
        sendResponse.replaceNullWithEmptyString(pendingPayment)
      ),
    };

    // Send response
    const message =
      response.upcomingPayments.length === 0 &&
      response.pendingPayments.length === 0
        ? "Data Not Found"
        : "";

    return sendResponse.success(res, response, message);
  } catch (error) {
    return sendResponse.error(res, error, "Something went wrong");
  }
};
const dashboard = async (req, res) => {
  const { filter = "year", value } = req.query;
  const branch = req.params.branch;
  var InvoicesResult;
  var PaymentResult;
  var UpcomingBookingResult;
  var PaymentsDataResult;
  var ChartStatsResult;

  try {
    InvoicesResult = await getInvoicesStats(branch);
   
      PaymentResult = await getPaymentsStats(branch);
      console.log("PaymentResult--", PaymentResult);
      
      UpcomingBookingResult = await getUpcomingBookingData(branch);
      PaymentsDataResult = await getPaymentsData(branch);
      ChartStatsResult = await getChartStats(branch);
      console.log("ChartStatsResult--", ChartStatsResult);

    const final = {
        total:{
            Invoices: InvoicesResult,
            PaymentDue: PaymentResult?.Pending,
            PaymentReceived: PaymentResult?.Received,
        },
      UpcomingBooking: UpcomingBookingResult,
      PaymentsUpcoming: PaymentsDataResult[0] || [],
      PaymentsPending: PaymentsDataResult[1] || [],
      ChartData: {
        costing:ChartStatsResult[0],
        booking:ChartStatsResult[1]
      },
    };

    return sendResponse.success(res, final, "Data Fetched Successfully");
  } catch (error) {
    return sendResponse.error(res, error, "Something went wrong");
  }
};

module.exports = {
  dashboard,
};
