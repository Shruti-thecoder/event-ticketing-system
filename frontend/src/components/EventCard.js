import React from 'react';
import { useNavigate } from 'react-router-dom';

function EventCard({ event }) {
    const navigate = useNavigate();

    return (
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <h2 style={{ color: '#1a1a2e', marginBottom: '8px' }}>{event.title}</h2>
                <p style={{ color: '#666', marginBottom: '6px' }}>📅 {new Date(event.date).toDateString()} at {event.time}</p>
                <p style={{ color: '#666', marginBottom: '6px' }}>📍 {event.location}</p>
                <p style={{ color: '#666', marginBottom: '6px' }}>🎟️ {event.availableSeats} seats left</p>
                <p style={{ color: '#e94560', fontWeight: 'bold' }}>₹{event.ticketPrice}</p>
            </div>
            <button
                onClick={() => navigate(`/book/${event._id}`)}
                style={{ background: '#e94560', color: 'white', padding: '12px 24px', borderRadius: '8px' }}
            >
                Book Ticket
            </button>
        </div>
    );
}

export default EventCard;