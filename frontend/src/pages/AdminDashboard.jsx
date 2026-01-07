import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Loader from '../components/Loader';

const AdminDashboard = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [coverImage, setCoverImage] = useState(null);
    const [pdfFile, setPdfFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        if (!userInfo || !userInfo.isAdmin) {
            navigate('/admin/login');
        } else {
            fetchBooks();
        }
    }, [navigate]);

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

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/admin/login');
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                await axios.delete(`${API_URL}/books/${id}`, config);
                toast.success('Book Removed');
                fetchBooks();
            } catch (error) {
                toast.error('Failed to delete book');
            }
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!coverImage || !pdfFile) {
            toast.error('Please select both Cover Image and PDF File');
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('coverImage', coverImage);
        formData.append('pdfFile', pdfFile);

        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            await axios.post(`${API_URL}/books`, formData, config);

            toast.success('Book Created Successfully');
            setShowForm(false);
            setUploading(false);
            // Reset form
            setTitle('');
            setDescription('');
            setPrice('');
            setCoverImage(null);
            setPdfFile(null);
            fetchBooks();

        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Upload failed');
            setUploading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '20px' }}>
            <div style={styles.header}>
                <h1>Admin Dashboard</h1>
                <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
            </div>

            <button
                className="btn btn-primary"
                onClick={() => setShowForm(!showForm)}
                style={{ marginBottom: '20px' }}
            >
                {showForm ? 'Cancel' : 'Add New Book'}
            </button>

            {showForm && (
                <div className="card fade-in" style={{ marginBottom: '30px' }}>
                    <h2>Add Book</h2>
                    <form onSubmit={submitHandler}>
                        <input
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <textarea
                            placeholder="Description"
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                        <input
                            type="number"
                            placeholder="Price (₹)"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />

                        <div style={styles.fileInput}>
                            <label>Cover Image:</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setCoverImage(e.target.files[0])}
                            />
                        </div>

                        <div style={styles.fileInput}>
                            <label>PDF File:</label>
                            <input
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => setPdfFile(e.target.files[0])}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={uploading}
                        >
                            {uploading ? 'Uploading...' : 'Create Book'}
                        </button>
                    </form>
                </div>
            )}

            {loading ? <Loader /> : (
                <div style={styles.tableRef}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>ID</th>
                                <th style={styles.th}>Title</th>
                                <th style={styles.th}>Price</th>
                                <th style={styles.th}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book._id} style={styles.tr}>
                                    <td style={styles.td}>{book._id}</td>
                                    <td style={styles.td}>{book.title}</td>
                                    <td style={styles.td}>₹{book.price}</td>
                                    <td style={styles.td}>
                                        <button
                                            className="btn btn-secondary"
                                            style={{ background: '#ef4444' }}
                                            onClick={() => handleDelete(book._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    fileInput: {
        marginBottom: '1rem',
        color: '#94a3b8',
    },
    tableRef: {
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        color: '#f1f5f9',
    },
    th: {
        textAlign: 'left',
        padding: '12px',
        background: '#1e293b',
        borderBottom: '1px solid #334155',
    },
    td: {
        padding: '12px',
        borderBottom: '1px solid #334155',
    },
    tr: {
        background: 'transparent',
    },
};

export default AdminDashboard;
