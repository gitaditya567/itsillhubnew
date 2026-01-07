import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import Loader from '../components/Loader';
import { toast } from 'react-hot-toast';

const Home = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Use environment variable later
    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/books`);
                setBooks(data);
                setLoading(false);
            } catch (error) {
                toast.error('Failed to load books');
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const handlePaymentSuccess = async (response, bookId) => {
        try {
            const verifyData = {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                bookId,
            };

            const { data } = await axios.post(`${API_URL}/payment/verify`, verifyData);

            if (data.success) {
                toast.success('Payment Successful! Downloading PDF...');

                // Trigger auto download
                const link = document.createElement('a');
                link.href = data.pdfUrl;
                link.setAttribute('download', 'ebook.pdf'); // Might not work for cross-origin without config
                link.setAttribute('target', '_blank');
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                toast.error('Payment verification failed');
            }
        } catch (error) {
            console.error(error);
            toast.error('Payment verification failed');
        }
    };

    const buyBook = async (book) => {
        try {
            const { data: order } = await axios.post(`${API_URL}/payment/create-order`, {
                bookId: book._id,
            });

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: 'E-Book Store',
                description: `Purchase ${book.title}`,
                image: 'https://via.placeholder.com/150', // Add logo
                order_id: order.id,
                handler: function (response) {
                    handlePaymentSuccess(response, book._id);
                },
                prefill: {
                    name: 'User Name',
                    email: 'user@example.com',
                    contact: '9999999999',
                },
                theme: {
                    color: '#4f46e5',
                },
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong during payment initialization');
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '10px', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Discover Latest E-Books
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
                    Instant access to premium content.
                </p>
            </header>

            {loading ? (
                <Loader />
            ) : books.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '50px' }}>
                    <h2>No books available right now.</h2>
                    <p>Please check back later or log in as admin to add books.</p>
                </div>
            ) : (
                <div style={styles.grid}>
                    {books.map((book) => (
                        <BookCard key={book._id} book={book} onBuy={buyBook} />
                    ))}
                </div>
            )}
        </div>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '30px',
    },
};

export default Home;
