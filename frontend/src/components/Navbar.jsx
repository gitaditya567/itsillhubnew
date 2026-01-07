import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <Link to="/" style={styles.logo}>
                    📚 E-BookStore
                </Link>
                <div style={styles.links}>
                    <Link to="/" style={styles.link}>Home</Link>
                    <Link to="/admin/login" style={styles.link}>Admin</Link>
                </div>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(2, 6, 23, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '700',
        background: 'linear-gradient(to right, #4f46e5, #ec4899)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    links: {
        display: 'flex',
        gap: '20px',
    },
    link: {
        color: '#94a3b8',
        fontWeight: '500',
        transition: 'color 0.3s ease',
    },
};

export default Navbar;
