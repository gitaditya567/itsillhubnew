import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const navToRegister = () => {
        // Navigate or show message. Registration is hidden/manual.
        toast('Registration is restricted to internal users.');
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${API_URL}/users/login`, {
                email,
                password,
            });

            if (data.isAdmin) {
                localStorage.setItem('userInfo', JSON.stringify(data));
                navigate('/admin/dashboard');
                toast.success('Welcome Admin');
            } else {
                toast.error('Not authorized as admin');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div style={styles.container}>
            <div className="card fade-in" style={styles.formCard}>
                <h1 style={styles.title}>Admin Login</h1>
                <form onSubmit={submitHandler}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100vh - 80px)', // Minus navbar
    },
    formCard: {
        width: '100%',
        maxWidth: '400px',
        padding: '40px',
    },
    title: {
        textAlign: 'center',
        marginBottom: '30px',
    },
};

export default AdminLogin;
