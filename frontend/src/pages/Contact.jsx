import React, { useState } from 'react';
import axios from 'axios';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            const response = await axios.post('http://localhost:2007/api/contact/submit', formData);
            if (response.data.success) {
                setStatus('Message sent successfully!');
                setFormData({ name: '', email: '', subject: '', message: '' });
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('Failed to send message. Please try again.');
        }
    };

    return (
        <div className="contact-container">
            <div className="hero">
                <div>
                    <h1>Contact Us</h1>
                    <p>Have questions or feedback? We'd love to hear from you. Fill out the form and our team will get back to you shortly.</p>
                </div>

                <div className="panel">
                    <h2>Send a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="group">
                            <label>YOUR NAME</label>
                            <input name="name" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="group">
                            <label>EMAIL ADDRESS</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="group">
                            <label>SUBJECT</label>
                            <input name="subject" value={formData.subject} onChange={handleChange} required />
                        </div>
                        <div className="group">
                            <label>MESSAGE</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '16px 18px',
                                    borderRadius: '20px',
                                    background: 'rgba(255, 255, 255, .1)',
                                    border: '1px solid transparent',
                                    color: '#fff',
                                    fontSize: '14px',
                                    outline: 'none',
                                    minHeight: '120px',
                                    resize: 'vertical'
                                }}
                            />
                        </div>
                        <button type="submit" className="submit">Send Message</button>
                    </form>
                    {status && <p style={{ marginTop: '20px', textAlign: 'center', color: status.includes('successfully') ? '#22c55e' : '#ef4444' }}>{status}</p>}
                </div>
            </div>
        </div>
    );
}

export default Contact;
