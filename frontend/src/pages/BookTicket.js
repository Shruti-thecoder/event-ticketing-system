import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function BookTicket() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [form, setForm] = useState({ buyerName: '', buyerEmail: '', ticketType: 'General' });
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        axios.get(`https://event-ticketing-system-d1pg.onrender.com/api/events/${id}`)
            .then(res => setEvent(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('https://event-ticketing-system-d1pg.onrender.com/api/tickets/book', {
                eventId: id,
                ...form
            });
            setTicket(res.data.ticket);
            toast.success('Ticket booked successfully!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error booking ticket');
        }
        setLoading(false);
    };

    if (!event) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div className="card">
                <h2 style={{ marginBottom: '6px', color: '#1a1a2e' }}>{event.title}</h2>
                <p style={{ color: '#666', marginBottom: '4px' }}>📅 {new Date(event.date).toDateString()} at {event.time}</p>
                <p style={{ color: '#666', marginBottom: '4px' }}>📍 {event.location}</p>
                <p style={{ color: '#e94560', fontWeight: 'bold', marginBottom: '20px' }}>₹{event.ticketPrice}</p>

                {!ticket ? (
                    <form onSubmit={handleSubmit}>
                        <label>Your Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={form.buyerName}
                            onChange={e => setForm({ ...form, buyerName: e.target.value })}
                            required
                        />
                        <label>Your Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={form.buyerEmail}
                            onChange={e => setForm({ ...form, buyerEmail: e.target.value })}
                            required
                        />
                        <label>Ticket Type</label>
                        <select
                            value={form.ticketType}
                            onChange={e => setForm({ ...form, ticketType: e.target.value })}
                        >
                            <option value="General">General</option>
                            <option value="VIP">VIP</option>
                        </select>
                        <button
                            type="submit"
                            style={{ background: '#e94560', color: 'white', width: '100%', marginTop: '10px' }}
                            disabled={loading}
                        >
                            {loading ? 'Booking...' : 'Book Ticket'}
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ color: 'green', marginBottom: '16px' }}>✅ Ticket Confirmed!</h3>
                        <p style={{ marginBottom: '16px' }}>Show this QR code at the entrance</p>
                        <img src={ticket.qrCode} alt="QR Code" style={{ width: '200px', height: '200px' }} />
                        <p style={{ marginTop: '16px', color: '#666' }}>Ticket ID: {ticket._id}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BookTicket;