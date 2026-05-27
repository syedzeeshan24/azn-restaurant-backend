const Support = require('../models/Support');

// @desc    Create new support ticket
// @route   POST /api/support
// @access  Public
exports.createTicket = async (req, res) => {
  try {
    const { name, email, subject, message, userId } = req.body;
    const ticket = new Support({ 
      user: userId || null,
      name, 
      email, 
      subject, 
      message 
    });
    const createdTicket = await ticket.save();
    res.status(201).json(createdTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all support tickets (Admin)
// @route   GET /api/support
// @access  Private/Admin
exports.getTickets = async (req, res) => {
  try {
    const tickets = await Support.find({}).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user tickets
// @route   GET /api/support/my
// @access  Private
exports.getMyTickets = async (req, res) => {
  try {
    const { email } = req.query; // Fallback to email if no user ID
    let query = {};
    
    if (req.user) {
      query = { user: req.user.id };
    } else if (email) {
      query = { email: email };
    } else {
      return res.status(400).json({ message: 'User identification required' });
    }

    const tickets = await Support.find(query).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reply to a ticket
// @route   PUT /api/support/:id/reply
// @access  Private/Admin
exports.replyToTicket = async (req, res) => {
  try {
    const ticket = await Support.findById(req.params.id);
    if (ticket) {
      ticket.reply = req.body.reply;
      ticket.status = 'Resolved';
      const updatedTicket = await ticket.save();
      res.json(updatedTicket);
    } else {
      res.status(404).json({ message: 'Ticket not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
