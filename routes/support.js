const express = require('express');
const router = express.Router();
const { createTicket, getTickets, getMyTickets, replyToTicket } = require('../controllers/supportController');
const { protect } = require('../middleware/authMiddleware');

router.get('/my', protect, getMyTickets);
router.post('/', createTicket);
router.get('/', getTickets);
router.put('/:id/reply', replyToTicket);

module.exports = router;
