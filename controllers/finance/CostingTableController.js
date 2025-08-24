

const mongoose = require('mongoose');
const CostingTable = require('../../models/CostingTable');
const Costing = require("../../models/Costing");
const sendResponse = require('../../utils/sendApiResponse');

const costing = async (req, res) => {
  try {
    const costings = await CostingTable.find();

    if (costings.length === 0) {
      return sendResponse.success(res, [], 'Data Not Found');
    }

    return sendResponse.success(res, costings, 'Costings retrieved successfully');
  } catch (error) {
    console.error('Error in costing:', error.message);
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const branchWiseCostings = async (req, res) => {
  const branch = req.params.branch;

  try {
    const costings = await CostingTable.aggregate([
      {
        $match: {
          branch: { $regex: `^${branch}$`, $options: 'i' },
        },
      },
    ]);

    if (costings.length === 0) {
      return sendResponse.success(res, [], 'Data Not Found');
    }

    const response = costings.map(data => sendResponse.replaceNullWithEmptyString(data));
    return sendResponse.success(res, response, 'Branch-wise costings retrieved successfully');
  } catch (error) {
    console.error('Error in branchWiseCostings:', error.message);
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const findCostingTables = async (req, res) => {
  const id = req.params.id;
  console.log('id-findCosting-', id);
  
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error('Invalid ID format');
    }

    const objectId = new mongoose.Types.ObjectId(id);
    console.log('objectId--', id);
    

    const costings = await CostingTable.aggregate([
      { $match: { _id: objectId } },
    ]);
    console.log('costings--', costings);

    // const finalResponse = {
    //   ...costings,
    //   costing: costings[costings?.destinations],
    // }

    if (costings.length === 0) {
      return sendResponse.success(res, [], 'Data Not Found');
    }
    const response = costings.map(data => sendResponse.replaceNullWithEmptyString(data));
    return sendResponse.success(res, response, 'Costing retrieved successfully');
  } catch (error) {
    console.error('Error in findCosting:', error.message);
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const addCostingTable = async (req, res) => {

  const {
    costing_objectId,
    costingId,
    branch,
    agentId,

    index_id,
    atta,
    insurance,
    curency_price,
    curency_symbol,
    selected_curency,
    setMarkup,
    total_net_rate,
    markup,
    gross_rate,
    total_net,
    destinations,
    status,
  } = req.body;

  try {

    const newCostingTable = new CostingTable({
      costing_objectId,
      costingId,
      branch,
      agentId,
      
      index_id,
      atta: atta,
      insurance: insurance,
      curency_price,
      curency_symbol,
      selected_curency,
      setMarkup,
      total_net_rate: total_net_rate,
      markup: markup,
      gross_rate: gross_rate,
      total_net: total_net,
      destinations: destinations,
      status: "Pending",
    });

    console.log('newCostingTable--', newCostingTable);

    
    const costingTable = await newCostingTable.save();
    
    const updateCosting = await Costing.updateOne(
      { _id: costing_objectId },
      { $push: { lastModified: new Date() } }
    )

    console.log('updateCosting--', updateCosting);
    

    if (!costingTable) {
      return sendResponse.error(res, costingTable, 'Failed to add costing Table s');
    }

    return sendResponse.created(res, costingTable, 'Costing created successfully');
  } catch (error) {
    console.error('Error adding costing Table:', error.message);
    return sendResponse.error(res, error.message, 'Failed to add costing Table sada');
  }
};  

const updateCosting = async (req, res) => {
  const _id = req.params.id; 
  // console.log("_id--", _id);
  
  // console.log("req.body--", req.body);

  const {
    costing_objectId,
    costingId,
    branch,
    agentId,

    index_id,
    atta,
    insurance,
    curency_price,
    curency_symbol,
    selected_curency,
    setMarkup,
    total_net_rate,
    markup,
    setMarkup_perpax,
    gross_rate,
    total_net,
    destinations,
    status,
  } = req.body;

  try {
    
    const existingCosting = await CostingTable.findById(_id);
    // console.log("existingCosting--", existingCosting);
    if (!existingCosting) {
      return sendResponse.error(res, null, 'Costing Table not found');
    }

    // Prepare fields to update
    const fieldsToUpdate = {
      costing_objectId,
      costingId,
      branch,
      agentId,

      index_id,
      atta: atta,
      insurance: insurance,
      curency_price,
      curency_symbol,
      selected_curency,
      setMarkup,
      setMarkup_perpax,
      total_net_rate: total_net_rate,
      markup: markup,
      gross_rate: gross_rate,
      total_net: total_net,
      destinations: destinations,
      status,
    };

    // existingCosting.costing_objectId = costing_objectId;
    // existingCosting.costingId = costingId;
    // existingCosting.branch = branch;
    // existingCosting.agentId = agentId;

    // existingCosting.index_id = index_id;
    // existingCosting.atta = atta;
    // existingCosting.insurance = insurance;
    // existingCosting.curency_price = curency_price;
    // existingCosting.curency_symbol = curency_symbol;
    // existingCosting.selected_curency = selected_curency;
    // existingCosting.setMarkup = setMarkup;
    // existingCosting.total_net_rate = total_net_rate;
    // existingCosting.markup = markup;
    // existingCosting.gross_rate = gross_rate;
    // existingCosting.total_net = total_net;
    // existingCosting.destinations = destinations; // Make sure this matches your destinationTypeSchema
    // existingCosting.status = status;

    // console.log('existingCosting--', existingCosting);
    // return

    
    const updatedCostingTable = await CostingTable.findByIdAndUpdate(
      _id,
      fieldsToUpdate,
      { new: true, runValidators: true } 
    );

    const updateCosting = await Costing.updateOne(
      { _id: costing_objectId },
      { $set: { lastModified: new Date() } }
    )

    console.log('updateCosting--', updateCosting);
    

    // const updatedCostingTable = await existingCosting.save();

    console.log("updatedCostingTable--", updatedCostingTable);

    
    if (!updatedCostingTable) {
      return sendResponse.error(res, null, 'Failed to update costing table');
    }

    // Send success response
    return sendResponse.success(res, updatedCostingTable, 'Costing table updated successfully');
  } catch (error) {
    console.error('Error updating costing:', error);
    return sendResponse.error(res, error, 'Failed to update costing table');
  }
};

const deleteCosting = async (req, res) => {
  const Id = req.params.id;

  try {
    const result = await CostingTable.findByIdAndDelete(Id);

    if (result) {
      return sendResponse.success(res, '', 'Costing Deleted Successfully');
    }
    else {
      return sendResponse.error(res, '', 'Costing not found');
    }

  } catch (error) {
    return sendResponse.error(res, error, 'Failed to Delete');
  }
};

const checkCosting = async (req, res) => {

  const { bookingId } = req.body;
  try {


    const costing = await Costing.findOne({bookingId:bookingId});
    if (costing) {

      return sendResponse.success(res, true, 'Costing Id Exist');
    }
    else {
      return sendResponse.error(res, false, 'Costing Id notFound');
    }
  } catch (error) {

    return sendResponse.error(res, error, 'something went wrong');
  }
}

module.exports = {
  costing,
  branchWiseCostings,
  addCostingTable,
  findCostingTables,
  updateCosting,
  deleteCosting,
  checkCosting
}



