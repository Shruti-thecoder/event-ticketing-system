const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    buyerName: {
        type: String,
        required: true
    },
    buyerEmail: {
        type: String,
        required: true
    },
    ticketType: {
        type: String,
        enum: ['General', 'VIP'],
        default: 'General'
    },
    qrCode: {
        type: String
    },
    status: {
        type: String,
        enum: ['booked', 'checked-in', 'cancelled'],
        default: 'booked'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Ticket', ticketSchema);