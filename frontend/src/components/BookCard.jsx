import React from 'react';

const BookCard = ({ book, onBuy }) => {
    return (
        <div className="card fade-in" style={styles.card}>
            <div style={styles.imageContainer}>
                <img
                    src={book.coverImage}
                    alt={book.title}
                    style={styles.image}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=No+Cover'; }}
                />
            </div>
            <div style={styles.content}>
                <h3 style={styles.title}>{book.title}</h3>
                <p style={styles.description}>{book.description}</p>
                <div style={styles.footer}>
                    <span style={styles.price}>₹{book.price}</span>
                    <button className="btn btn-primary" onClick={() => onBuy(book)}>
                        Pay Now
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    card: {
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
    },
    imageContainer: {
        width: '100%',
        height: '250px',
        backgroundColor: '#1e293b',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    content: {
        padding: '20px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    },
    title: {
        fontSize: '1.25rem',
        marginBottom: '10px',
        fontWeight: '600',
    },
    description: {
        color: '#94a3b8',
        fontSize: '0.9rem',
        marginBottom: '20px',
        flex: 1,
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
    },
    price: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: '#10b981',
    },
};

export default BookCard;
