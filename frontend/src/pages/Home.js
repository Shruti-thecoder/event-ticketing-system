import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';

function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://event-ticketing-system-d1pg.onrender.com/api/events/all')
            .then(res => {
                setEvents(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading events...</p>;

    return (
        <div>
            <h1 style={{ marginBottom: '24px', color: '#1a1a2e' }}>🎉 Upcoming Events</h1>
            {events.length === 0 ? (
                <p>No events found.</p>
            ) : (
                events.map(event => <EventCard key={event._id} event={event} />)
            )}
        </div>
    );
}

export default Home;