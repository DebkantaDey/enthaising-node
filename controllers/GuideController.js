
const { validateGuide } = require('../validator/guideValidation');
const Guide = require('../models/Guide');
const Booking = require('../models/Booking');

const sendResponse = require('../utils/sendApiResponse');
const history = require('../utils/history');

const guides = async (req, res) => {
    try {
        const guides = await Guide.find();
        const response = guides.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};

const branchWiseGuides = async (req, res) => {
    const branch = req.params.branch;
    try {
        const guides = await Guide.find({ branch: { $regex: `^${branch}$`, $options: 'i' } });
        const response = guides.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, [], 'Data Not Found');
        }

        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};

const findGuide = async (req, res) => {
    try {
        const Id = req.params.id;
        const guide = await Guide.findById(Id);

        if (!guide) {
            return sendResponse.error(res, '', 'Guide Not Found');
        }

        const response = sendResponse.replaceNullWithEmptyString(guide.toObject());
        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');

    }
};


const addGuide = async (req, res) => {
    const {
      bookingId,
      guideDetails = [], // Similar to mealDetails in addMeal
    } = req.body;
  
    try {
      // Validate if the Booking entity exists
      const findBooking = await Booking.findById(bookingId);
      if (!findBooking) {
        return sendResponse.error(res, '', 'Booking ID Not Found');
      }
  
      const guidePromises = guideDetails.map(detail => {
        // Handle arrays for each field (similar to meal handling)
        const paxTypes = Array.isArray(detail.paxType) ? detail.paxType : [detail.paxType];
        const expenses = Array.isArray(detail.expenses) ? detail.expenses : [detail.expenses];
        const tours = Array.isArray(detail.tours) ? detail.tours : [detail.tours]

        const guideEntries = paxTypes.map((paxType, index) => {
          const expense = expenses[index] || {};
          const tour = tours[index] || {};
  
          const paxTypeData = {
            adults: paxType.adults || 0,
            children: paxType.children || 0,
            infants: paxType.infants || 0,
            tourLeaders: paxType.tourLeaders || 0,
            guides: paxType.guides || 0,
            foc: paxType.foc || 0,
          };
  
          const expenseData = {
            item: expense.item || "",
            quantity: expense.quantity || 0,
            pricePerUnit: expense.pricePerUnit || 0,
            totalPrice: expense.totalPrice || 0,
            valueAddedTax: expense.valueAddedTax || 0,
            remarks: expense.remarks || "",
          };
  
          const tourData = {
            tour: tour.tour || "",
            date: tour.date || "",
            noOfAdults: tour.noOfAdults || 0,
            noOfChildren: tour.noOfChildren || 0,
            ratePerPax: tour.ratePerPax || 0,
            ratePerChild: tour.ratePerChild || 0,
            tourPricePerAdult: tour.tourPricePerAdult || 0,
            tourPricePerChild: tour.tourPricePerChild || 0,
            totalTourPriceAdults: tour.totalTourPriceAdults || 0,
            totalTourPriceChildren: tour.totalTourPriceChildren || 0,
            commission: Boolean(tour.commission && tour.commission.trim() === "1"),
            remarks: tour.remarks || "",
          };
  
          return new Guide({
            bookingId: bookingId || undefined,
            branch: detail.branch || undefined,
            guideName: detail.guideName || undefined,
            guideContact: detail.guideContact || undefined,
            nationalIdNo: detail.nationalIdNo || undefined,
            guideLicenseNo: detail.guideLicenseNo || undefined,
            licenseValidTill: detail.licenseValidTill || undefined,
            tourStartDate: detail.tourStartDate || undefined,
            tourStartTime: detail.tourStartTime || undefined,
            tourEndDate: detail.tourEndDate || undefined,
            tourEndTime: detail.tourEndTime || undefined,
            paxType: [paxTypeData], // Wrapped in array like meals in addMeal
            noOfDays: detail.noOfDays || 0,
            noOfNights: detail.noOfNights || 0,
            guideFeePerDay: detail.guideFeePerDay || 0,
            guideAccommodationPerNight: detail.guideAccommodationPerNight || 0,
            totalAmount: detail.totalAmount || 0,
            remarks: detail.remarks || "",
            expenses: [expenseData], // Wrapped in array
            tours: [tourData], // Wrapped in array
            totalCommissionTourManager: detail.totalCommissionTourManager || 0,
            totalCommissionGuide: detail.totalCommissionGuide || 0,
            totalCommissionDMC: detail.totalCommissionDMC || 0,
            totalAdvance: detail.totalAdvance || 0,
            totalExpense: detail.totalExpense || 0,
            guidePayDMC: detail.guidePayDMC || 0,
            dmcPayGuide: detail.dmcPayGuide || 0,
          }).save();
        });
  
        return Promise.all(guideEntries);
      });
  
      const savedGuides = await Promise.all(guidePromises);
  
      if (savedGuides.flat().length > 0) {
        return sendResponse.created(res, savedGuides.flat(), 'Guides added successfully');
      } else {
        return sendResponse.error(res, '', 'Failed to add guides');
      }
    } catch (error) {
      return sendResponse.error(res, error.message, 'Failed to add guides');
    }
  };
  

const updateGuide = async (req, res) => {
    const isValid = validateGuide(res, req.body);
    if (!isValid) return;

    const Id = req.params.id;
    const {
        branch,
        guideName,
        guideContact,
        nationalIdNo,
        guideLicenseNo,
        licenseValidTill,
        tourStartDate,
        tourStartTime,
        tourEndDate,
        tourEndTime,
        paxType,
        noOfDays,
        noOfNights,
        guideFeePerDay,
        guideAccommodationPerNight,
        totalAmount,
        remarks,
        expenses,
        tours,
        totalCommissionTourManager,
        totalCommissionGuide,
        totalCommissionDMC,
        totalAdvance,
        totalExpense,
        guidePayDMC,
        dmcPayGuide,
        bookingId
    } = req.body;

    try {
        const findGuide = await Guide.findById(Id);
        if (!findGuide) {
            return sendResponse.error(res, '', 'Guide Not Found');
        }
        const findBooking = await Booking.findById(bookingId);
        if (!findBooking) {
            return sendResponse.error(res, '', 'Booking Id Not Found');
        }

        const fieldsToUpdate = {
            bookingId:bookingId,
            branch: branch,
            guideName: guideName,
            guideContact: guideContact,
            nationalIdNo: nationalIdNo,
            guideLicenseNo: guideLicenseNo,
            licenseValidTill: licenseValidTill,
            tourStartDate: tourStartDate,
            tourStartTime: tourStartTime,
            tourEndDate: tourEndDate,
            tourEndTime: tourEndTime,
            paxType: paxType,
            noOfDays: noOfDays,
            noOfNights: noOfNights,
            guideFeePerDay: guideFeePerDay,
            guideAccommodationPerNight: guideAccommodationPerNight,
            totalAmount: totalAmount,
            remarks: remarks,
            expenses: expenses,
            tours: tours,
            totalCommissionTourManager: totalCommissionTourManager,
            totalCommissionGuide: totalCommissionGuide,
            totalCommissionDMC: totalCommissionDMC,
            totalAdvance: totalAdvance,
            totalExpense: totalExpense,
            guidePayDMC: guidePayDMC,
            dmcPayGuid: dmcPayGuide
        };

        const changes = history.compareFields(fieldsToUpdate, findGuide.toObject());

        const guide = await Guide.findByIdAndUpdate(Id,
            fieldsToUpdate,
            { new: true }
        );


        if (guide && changes) {

            await history.store(bookingId, changes, 'guides');
        }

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






