import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
    nav: {
        background: '#1a1a2e',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    logo: {
        color: '#e94560',
        fontSize: '22px',
        fontWeight: 'bold',
        textDecoration: 'none'
    },
    links: {
        display: 'flex',
        gap: '20px'
    },
    link: {
        color: 'white',
        textDecoration: 'none',
        fontSize: '15px',
        fontWeight: '500'
    }
};

function Navbar() {
    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.logo}>🎟️ EventTick</Link>
            <div style={styles.links}>
                <Link to="/" style={styles.link}>Events</Link>
                <Link to="/scanner" style={styles.link}>Scanner</Link>
            </div>
        </nav>
    );
}

export default Navbar;