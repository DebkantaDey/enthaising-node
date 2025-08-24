const Counter = require("../models/CounterModel");

const generateUniqueId = async (prefix, length) => {
  const counter = await Counter.findOneAndUpdate(
    { name: prefix }, 
    { $inc: { value: 1 } }, // Increment counter
    { new: true, upsert: true } // Create if doesn't exist
  );

  const numberPart = counter.value.toString().padStart(length, "0"); // Ensure correct length
  return `${prefix}${numberPart}`;
};

module.exports = generateUniqueId
