const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const Support = require('../models/Support');
const Booking = require('../models/Booking');
const Agent = require('../models/products/ProductAgent');
const sendResponse = require('../utils/sendApiResponse');
const OTP = require('../models/OTP');

const getAllTickets = async (req, res) => {
  try {

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    const totalItems = await Support.countDocuments();


    const skip = (page - 1) * limit;

    const tickets = await Support.find().sort({ createdAt: -1 }).skip(skip).limit(limit)

    const host = req.get('host');  // Get the host dynamically

    const response = tickets.map(ticket => {
      const ticketObj = sendResponse.replaceNullWithEmptyString(ticket.toObject());


      ticketObj.userDetails.attachmentLink = ticketObj.userDetails.attachment
        ? `http://${host}/public/uploads/attachment/${ticketObj.userDetails.attachment}`
        : '';

      // Generate attachment links for each reply if the attachments exist
      ticketObj.replies = ticketObj.replies.map(reply => {
        reply.attachmentLink = reply.attachment
          ? `http://${host}/public/uploads/attachment/${reply.attachment}`
          : '';
        return reply;
      });

      return ticketObj;
    });

    if (response.length === 0) {
      return sendResponse.success(res,
        {
          items: [],
          totalItems: 0,
          totalPages: 0,
          itemsPerPage: limit,
          currentPage: page,
        }, 'No tickets found');
    }


    const totalPages = Math.ceil(totalItems / limit);

    return sendResponse.success(res,
      {
        items: response,
        totalItems,
        totalPages,
        itemsPerPage: limit,
        currentPage: page,
      }
    );
  } catch (error) {
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const getBranchWiseTickets = async (req, res) => {
  const branch = req.params.branch;

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;

  const totalItems = await Support.countDocuments();


  const skip = (page - 1) * limit;

  try {
    const tickets = await Support.find({ branch: { $regex: `^${branch}$`, $options: 'i' } }).sort({ createdAt: -1 }).skip(skip).limit(limit);

    const host = req.get('host');  // Get the host dynamically

    const response = tickets.map(ticket => {
      const ticketObj = sendResponse.replaceNullWithEmptyString(ticket.toObject());

      // Generate attachment link for userDetails if the attachment exists
      ticketObj.userDetails.attachmentLink = ticketObj.userDetails.attachment
        ? `http://${host}/public/uploads/attachment/${ticketObj.userDetails.attachment}`
        : '';

      // Generate attachment links for each reply if the attachments exist
      ticketObj.replies = ticketObj.replies.map(reply => {
        reply.attachmentLink = reply.attachment
          ? `http://${host}/public/uploads/attachment/${reply.attachment}`
          : '';
        return reply;
      });

      return ticketObj;
    });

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

  } catch (error) {
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const getTicketsByTicketId = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const tickets = await Support.find({ ticketId });

    const host = req.get('host');  // Get the host dynamically

    const response = tickets.map(ticket => {
      const ticketObj = sendResponse.replaceNullWithEmptyString(ticket.toObject());

      // Generate attachment link for userDetails if the attachment exists
      ticketObj.userDetails.attachmentLink = ticketObj.userDetails.attachment
        ? `http://${host}/public/uploads/attachment/${ticketObj.userDetails.attachment}`
        : '';

      // Generate attachment links for each reply if the attachments exist
      ticketObj.replies = ticketObj.replies.map(reply => {
        reply.attachmentLink = reply.attachment
          ? `http://${host}/public/uploads/attachment/${reply.attachment}`
          : '';
        return reply;
      });

      return ticketObj;
    });

    if (response.length === 0) {
      return sendResponse.error(res, '', 'No tickets found for this sender');
    }

    return sendResponse.success(res, response);

  } catch (error) {
    return sendResponse.error(res, error, 'Something went wrong');
  }
};

const updateTicketStatus = async (req, res) => {
  const ticketId = req.params.id;
  const { status } = req.body;

  try {
    // Use findOneAndUpdate for updating
    const updatedTicket = await Support.findOneAndUpdate(
      { ticketId: ticketId },
      { status: status }, // You can simplify this directly
      { new: true } // Return the updated document
    );

    if (updatedTicket) {
      return sendResponse.success(res, updatedTicket, 'Status successfully changed');
    } else {
      return sendResponse.error(res, '', 'Support ticket not found');
    }
  } catch (error) {
    return sendResponse.error(res, error, 'Failed to change status');
  }
};

const createTicket = async (req, res) => {
  const { userDetails, status, bookingId } = req.body;

  try {

    const attachment = req.file ? req.file.filename : null;
    const ticketId = 'TK' + Math.floor(10000 + Math.random() * 90000);

    const booking = await Booking.findOne({ bookingId: bookingId });
    if (!booking) {
      return sendResponse.error(res, '', 'Booking not found');
    }

    const newTicket = new Support({
      ticketId: ticketId,
      branch: booking.branch,
      userDetails: {
        name: userDetails.name,
        email: userDetails.email,
        phone: userDetails.phone,
        subject: userDetails.subject,
        description: userDetails.description,
        address: userDetails.address,
        attachment: attachment,
        ticketCreater: userDetails.ticketCreater,
      },
      status,
      adminResponse: 0

    });

    // Save to database
    const savedTicket = await newTicket.save();

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // Use `true` for port 465, `false` for all other ports      
      auth: {
        user: 'smtp.dotlinkertech@gmail.com', // Your email address
        pass: 'zlvwuvrzaliqnlma' // Your email password
      }
    });

    const link = 'https://entha.dotlinkertech.com/team-support';
    const mailOptions = {
      from: 'smtp.dotlinkertech@gmail.com',
      to: userDetails.email,
      subject: 'Query Successfully Raised',
      text: `Dear ${userDetails.name},\n\nThank you for reaching out to us. 
            Your query has been successfully submitted. Below are the details of your query:\n\nTicket ID: ${ticketId}\n\nYou can track 
            the status of your query using the following link: ${link}\n\nIf you have any further questions or concerns, 
            please don't hesitate to contact us.\n\nBest regards,\n Support Team`,
    };


    try {
      await transporter.sendMail(mailOptions);

      if (savedTicket) {
        return sendResponse.created(res, savedTicket, 'Support ticket created successfully');
      } else {
        return sendResponse.error(res, null, 'Failed to create support ticket');
      }
    } catch (error) {

      return sendResponse.error(res, error, 'Failed to send email');
    }


  } catch (error) {
    return sendResponse.error(res, error, 'Failed to create ticket');
  }
};

const ReplyToTicket = async (req, res) => {
  const ticketId = req.params.id;
  const { senderEmail, message, messageFrom, name, status, isAdmin } = req.body;

  try {

    const attachment = req.file ? req.file.filename : null;

    const updatedTicket = await Support.findOneAndUpdate(
      { ticketId: ticketId },
      {
        $push: {
          replies: {
            senderEmail: senderEmail,
            message: message,
            attachment: attachment,
            messageFrom: messageFrom,
            name: name
          }
        },
        status: status
      },
      { new: true }
    );

    if (updatedTicket) {
      if (isAdmin == 1) {

        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 587,
          secure: false, // Use `true` for port 465, `false` for all other ports      
          auth: {
            user: 'testimga303@gmail.com', // Your email address
            pass: 'eehhckjkofdmgdon' // Your email password
          }
        });

        const link = 'https://entha.dotlinkertech.com/team-support';
        const mailOptions = {
          from: 'testimga303@gmail.com',
          to: updatedTicket.userDetails.email,
          subject: 'Query Reply from suport Team',
          text: `Dear ${updatedTicket.userDetails.name},\n You got new response from the support team. 
                     Below are the details of your query:\n\nTicket ID: ${ticketId}\n\nplease track 
                    the status of your query using the following link: ${link}\n\nIf you have any further questions or concerns, 
                    please don't hesitate to contact us.\n\nBest regards,\n Support Team`,
        };

        await transporter.sendMail(mailOptions);

      }
      const readStatus = await Support.findOneAndUpdate(
        { ticketId: ticketId },
        { adminResponse: isAdmin == 1 ? 1 : 0 },
        { new: true }
      );

      return sendResponse.success(res, updatedTicket, 'Reply added successfully');
    } else {
      return sendResponse.error(res, null, 'Failed to add reply else');
    }

  } catch (error) {
    return sendResponse.error(res, error, 'Failed to add reply catch');
  }
};

const sendEmailOTP = async (email, res) => {
  console.log('email', email);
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
    to: email,
    subject: 'Test Email from Node.js',
    text: `Verify this OTP ${otp}`,
  };

  try {
    await OTP.createOrUpdate({
      email: email,
      otp: otp,
      otp_expiry: new Date(Date.now() + 1000 * 60 * 5), // 5 minutes from now
    });

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    if (res) {
      return sendResponse.error(res, error, 'Failed to send email');
    }
    return false;
  }
};

const getTicketByEmail = async (req, res) => {
  const { bookingId } = req.body;
  const booking = await Booking.findOne({ bookingId: bookingId });
  console.log('booking data', booking);
  if (!booking) {
    return sendResponse.error(res, '', 'Booking not found');
  }

  console.log('booking', booking);
  const agent = await Agent.findOne({ _id: booking.agentID });
  console.log('agent', agent);
  if (!agent) {
    return sendResponse.error(res, '', 'Agent not found');
  }

  const email = agent.email;
  console.log('email', email);
  await sendEmailOTP(email, res);

  const tickets = await Support.find({ 'userDetails.email': email });

  console.log('tickets', tickets);

  const response = {
    tickets: tickets,
    agent: {
      name: agent.name,
      email: agent.email,
      phone: agent.phone,
      company: agent.company,
      address: agent.address
    },
    booking: {
      bookingId: booking.bookingId,
      status: booking.status,
      createdAt: booking.createdAt
    }
  };

  return sendResponse.success(res, response, 'Tickets and agent data fetched successfully');
}

const getTicketsByEmail = async (req, res) => {
  const { email } = req.query;
  const tickets = await Support.find({ 'userDetails.email': email });
  return sendResponse.success(res, tickets, 'All Tickets fetched successfully');
}

module.exports = {
  getAllTickets,
  getTicketsByTicketId,
  updateTicketStatus,
  createTicket,
  ReplyToTicket,
  getBranchWiseTickets,
  getTicketByEmail,
  getTicketsByEmail
};
