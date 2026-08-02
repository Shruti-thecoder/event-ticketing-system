const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Ticket = require('../models/Ticket');
const Event = require('../models/Event');

// Book a ticket
router.post('/book', async (req, res) => {
    try {
        const { eventId, buyerName, buyerEmail, ticketType } = req.body;

        // Check event exists
        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Check seats available
        if (event.availableSeats <= 0) {
            return res.status(400).json({ message: 'No seats available' });
        }

        // Create ticket
        const ticket = new Ticket({
            event: eventId,
            buyerName,
            buyerEmail,
            ticketType: ticketType || 'General'
        });

        // Generate QR Code
        const qrData = JSON.stringify({
            ticketId: ticket._id,
            eventId,
            buyerName,
            buyerEmail
        });
        ticket.qrCode = await QRCode.toDataURL(qrData);

        // Save ticket
        await ticket.save();

        // Reduce available seats
        event.availableSeats -= 1;
        await event.save();

        res.status(201).json({
            message: 'Ticket booked successfully',
            ticket
        });
    } catch (error) {
        res.status(500).json({ message: 'Error booking ticket', error });
    }
});

// Verify/Scan QR Code
router.post('/verify', async (req, res) => {
    try {
        const { ticketId } = req.body;

        const ticket = await Ticket.findById(ticketId).populate('event');
        if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

        if (ticket.status === 'checked-in') {
            return res.status(400).json({ message: 'Ticket already used!' });
        }

        if (ticket.status === 'cancelled') {
            return res.status(400).json({ message: 'Ticket is cancelled' });
        }

        // Mark as checked in
        ticket.status = 'checked-in';
        await ticket.save();

        res.status(200).json({
            message: 'Check-in successful!',
            ticket
        });
    } catch (error) {
        res.status(500).json({ message: 'Error verifying ticket', error });
    }
});

// Get all tickets for an event
router.get('/event/:eventId', async (req, res) => {
    try {
        const tickets = await Ticket.find({ event: req.params.eventId });
        res.status(200).json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tickets', error });
    }
});

module.exports = router;