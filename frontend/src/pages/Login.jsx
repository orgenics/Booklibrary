import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login({ onLogin }) {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:2007/api/auth/login', formData);
            if (response.data.success) {
                onLogin(response.data);
                navigate(response.data.user.role === 'admin' ? '/admin' : '/');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
            <div className="panel" style={{ width: '400px' }}>
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="group">
                        <label>EMAIL</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                    </div>
                    <div className="group">
                        <label>PASSWORD</label>
                        <input type="password" name="password" value={formData.password} onChange={handleInputChange} required />
                    </div>
                    <button type="submit" className="submit">Log In</button>
                </form>
                <p style={{ marginTop: '20px', textAlign: 'center', opacity: 0.7 }}>
                    Don't have an account? <Link to="/signup" style={{ color: 'var(--gold)' }}>Sign Up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
