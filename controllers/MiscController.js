const { validateMisc } = require("../validator/miscValidation");
const Misc = require("../models/Misc");
const Booking = require("../models/Booking");

const sendResponse = require("../utils/sendApiResponse");
const history = require("../utils/history");

const miscs = async (req, res) => {
  try {
    const misc = await Misc.find();
    const response = misc.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong");
  }
};

const branchWiseMics = async (req, res) => {
  const branch = req.params.branch;
  try {
    const misc = await Misc.find({
      branch: { $regex: `^${branch}$`, $options: "i" },
    });
    const response = misc.map((data) =>
      sendResponse.replaceNullWithEmptyString(data.toObject())
    );

    if (response.length === 0) {
      return sendResponse.success(res, [], "Data Not Found");
    }

    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong");
  }
};

const findMisc = async (req, res) => {
  try {
    const Id = req.params.id;
    const misc = await Misc.findById(Id);

    if (!misc) {
      return sendResponse.error(res, "", "Misc Not Found");
    }

    const response = sendResponse.replaceNullWithEmptyString(misc.toObject());
    return sendResponse.success(res, response);
  } catch (error) {
    return sendResponse.error(res, error, "something went wrong"); // Ensure to send only the error
  }
};

const addMisc = async (req, res) => {
  const { bookingId, branch, type, totalPrice, valueAddedTax, remarks } = req.body;

  try {
    const image = req.file ? req.file.filename : null;
    const findBooking = await Booking.findById(bookingId);
    if (!findBooking) {
      return sendResponse.error(res, "", "Booking ID Not Found");
    }

    // Process each misc detail
    const savedMiscs = await Promise.all(

        miscDetails.map(detail => {
            // Create and save each Misc item
            return new Misc({
                bookingId,
                branch:detail.branch,
                totalPrice:detail.totalPrice,
                valueAddedTax:detail.valueAddedTax,
                image: image,
                remarks:detail.remarks
            }).save();
        })
    );

    const newMics = new Misc({
      bookingId,
      branch: branch,
      type: type || "",
      totalPrice: totalPrice,
      valueAddedTax: valueAddedTax,
      image: image,
      remarks: remarks,
    });

    const savedMisc = await newMics.save();
    if (!savedMisc) {
      return sendResponse.error(
        res,
        "",
        "Failed to Add Misc Items"
      );
    }else{
        return sendResponse.created(res, savedMisc, "Misc Items Added Successfully");
    }


    // if (savedMiscs.length > 0) {
    //     return sendResponse.created(res, savedMiscs, 'Misc Items Added Successfully');
    // } else {
    //     return sendResponse.error(res, '', 'Failed to Add Misc Items');
    // }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Add");
  }
};

const updateMisc = async (req, res) => {
  const isValid = validateMisc(res, req.body);
  if (!isValid) return;

  const Id = req.params.id;
  const {
    bookingId,
    branch,
    type,
    remarks,
    totalPrice,
    valueAddedTax,
    totalMiscCount,
  } = req.body;

  try {
    const findMisc = await Misc.findById(Id);
    if (!findMisc) {
      return sendResponse.error(res, "", "Misc Not Found");
    }

    const findBooking = await Booking.findById(bookingId);
    if (!findBooking) {
      return sendResponse.error(res, "", "BookingId Not Found");
    }

    const fieldsToUpdate = {
      bookingId: bookingId,
      branch: branch,
      type: type,
      totalPrice: totalPrice,
      valueAddedTax: valueAddedTax,
      totalMiscCount: totalMiscCount,
      remarks: remarks,
    };
    const changes = history.compareFields(fieldsToUpdate, findMisc.toObject());

    const misc = await Misc.findByIdAndUpdate(Id, fieldsToUpdate, {
      new: true,
    });

    if (misc && changes) {
      await history.store(bookingId, changes, "misc");
    }
    if (misc) {
      return sendResponse.success(res, misc, "Misc updated successfully");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Update");
  }
};

const deleteMisc = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await Misc.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, "", "Misc deleted successfully");
    } else {
      return sendResponse.error(res, "", "Misc not found");
    }
  } catch (error) {
    return sendResponse.error(res, error, "Failed to Delete");
  }
};

module.exports = {
  addMisc,
  miscs,
  branchWiseMics,
  deleteMisc,
  findMisc,
  updateMisc,
};
