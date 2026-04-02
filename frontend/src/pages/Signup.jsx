import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Signup({ onLogin }) {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:2007/api/auth/signup', formData);
            if (response.data.success) {
                // Automatically login after signup
                const loginRes = await axios.post('http://localhost:2007/api/auth/login', { email: formData.email, password: formData.password });
                onLogin(loginRes.data);
                navigate('/');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Signup failed');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh' }}>
            <div className="panel" style={{ width: '400px' }}>
                <h2>Sign Up</h2>
                <form onSubmit={handleSubmit}>
                    <div className="group">
                        <label>NAME</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div className="group">
                        <label>EMAIL</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                    </div>
                    <div className="group">
                        <label>PASSWORD</label>
                        <input type="password" name="password" value={formData.password} onChange={handleInputChange} required />
                    </div>
                    <button type="submit" className="submit">Create Account</button>
                </form>
                <p style={{ marginTop: '20px', textAlign: 'center', opacity: 0.7 }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--gold)' }}>Log In</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
