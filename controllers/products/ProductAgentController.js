
const Agent = require('../../models/products/ProductAgent');
const sendResponse = require('../../utils/sendApiResponse');
const generateUniqueId = require('../CounterController');

const agent = async (req, res) => {
    try {

        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
  
        const totalItems = await Agent.countDocuments();
  
  
        const skip = (page - 1) * limit;

        const agents = await Agent.find().sort({ createdAt: -1 }).skip(skip).limit(limit)

        // Process the response to replace null with empty strings
        const response = agents.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        // Check if there is any data found
        if (response.length === 0) {
            return sendResponse.success(res, {
            items: [],
            totalItems: 0,
            totalPages: 0,
            itemsPerPage: limit,
            currentPage: page,
            }, 'Data Not Found');
        }

        const totalPages = Math.ceil(totalItems / limit);

        // Return the response with the populated and filtered data
        return sendResponse.success(res, {
            items: response,
          totalItems,
          totalPages,
          itemsPerPage: limit,
          currentPage: page,
        });

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};

const branchWiseAgent = async (req, res) => {
    const branch = req.params.branch;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    const totalItems = await Agent.countDocuments();


    const skip = (page - 1) * limit;


    try {

        const agents = await Agent.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit)

        const response = agents.map(data => sendResponse.replaceNullWithEmptyString(data.toObject()));

        if (response.length === 0) {
            return sendResponse.success(res, {
            items: [],
            totalItems: 0,
            totalPages: 0,
            itemsPerPage: limit,
            currentPage: page,
            }, 'Data Not Found');
        }
        const totalPages = Math.ceil(totalItems / limit);
        
        return sendResponse.success(res, {
            items: response,
          totalItems,
          totalPages,
          itemsPerPage: limit,
          currentPage: page,
        });

        return sendResponse.success(res, response);

    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong');
    }
};

const findAgent = async (req, res) => {
    try {
        const Id = req.params.id;
        const data = await Agent.findById(Id);

        if (!data) return sendResponse.error(res, '', 'Agent Not found')

        const response = sendResponse.replaceNullWithEmptyString(data.toObject());
        return sendResponse.success(res, response, '');
    } catch (error) {
        return sendResponse.error(res, error, 'something went wrong')

    }
}

const addAgent = async (req, res) => {
    // const isValid = validateAgent(res, req.body);
    // if (!isValid) return;

    const {  branch,
        name,
        email,
        phone,
        companyName,
        fax,
        nationality,
        address,
        state,
        city,
        zip } = req.body;

    try {
        const existingEmail = await Agent.findOne({ email }); 
        const existingPhone = await Agent.findOne({ phone });
        
        if (existingEmail) {
            return res.status(401).json({ error: 'Email Already Exists' });
        }
        if (existingPhone) {
            return res.status(401).json({ error: 'Phone No Already Exists' });
        }
        const uniqueId = await generateUniqueId("AG", 4);
        const newAgent = new Agent({
            branch,
            agent_id: uniqueId,
            name,
            email,
            phone,
            companyName,
            fax,
            nationality,
            address,
            state,
            city,
            zip
        });
        await newAgent.save();


        const response = {
            id: newAgent._id,
            name: newAgent.name,
            email: newAgent.email,
            phone: newAgent.phone,
            branch: newAgent.branch,
        
        };

        return sendResponse.success(res, response, 'Agent Added Successfully');

    } catch (error) {
        return sendResponse.error(res, error, 'Failed to add');

    }
};

const updateAgent = async (req, res) => {
   const{ 
          branch,
          name,
          email,
          phone,
          companyName,
          fax,
          nationality,
          address,
          state,
          city,
          zip 
        } = req.body;
    
        const Id = req.params.id;

    try {

        const updateAgent = await Agent.findByIdAndUpdate(
            Id,
            {
                branch: branch,
                name: name,
                email: email,
                phone: phone,
                companyName: companyName,
                fax: fax,
                nationality: nationality,
                address: address,
                state: state,
                city: city,
                zip: zip
            },
            { new: true }
        );


        if (!updateAgent) {
            return sendResponse.error(res, '', 'Agent record not found');
        }

        const response = {
            id: updateAgent._id,
            name: updateAgent.name,
            email: updateAgent.email,
            phone: updateAgent.phone,
        };

        return sendResponse.success(res, response, 'Agent Updated Successfully');
    } catch (error) {
        return sendResponse.error(res, error, 'Failed to update')

    }
};

const deleteAgent = async (req, res) => {
    const Id = req.params.id;

    try {
        const agent = await Agent.findByIdAndDelete(Id);

        if (agent) {
            return sendResponse.success(res, '', 'Agent Deleted successfully');
        }
        else {
            return sendResponse.error(res, '', 'Agent not found');
        }

    } catch (error) {

        return sendResponse.error(res, error, 'Failed to Delete');
    }
};

module.exports = {
    branchWiseAgent,
    agent,
    findAgent,
    addAgent,
    deleteAgent,
    updateAgent
}