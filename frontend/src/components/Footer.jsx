import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer style={{
            marginTop: '80px',
            padding: '60px 40px 30px',
            background: 'var(--glass)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--line)',
            borderRadius: '40px 40px 0 0'
        }}>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px',
                maxWidth: '1400px',
                margin: '0 auto'
            }}>
                <div>
                    <h3 style={{ fontFamily: 'Playfair Display', color: 'var(--gold)', fontSize: '24px', marginBottom: '20px' }}>Bookverse</h3>
                    <p style={{ opacity: 0.7, fontSize: '14px', lineHeight: '1.6' }}>
                        Your gateway to the digital library. Explore, learn, and grow with our curated collection of books from around the world.
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '20px', fontSize: '16px' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, opacity: 0.7, fontSize: '14px' }}>
                        <li style={{ marginBottom: '10px' }}><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link></li>
                        <li style={{ marginBottom: '10px' }}><Link to="/collection" style={{ color: 'white', textDecoration: 'none' }}>Collection</Link></li>
                        <li style={{ marginBottom: '10px' }}><Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '20px', fontSize: '16px' }}>Contact Details</h4>
                    <ul style={{ listStyle: 'none', padding: 0, opacity: 0.7, fontSize: '14px' }}>
                        <li style={{ marginBottom: '10px' }}>📍 2nd Floor, S.V. Ptel Clg, Surat, Gujarat</li>
                        <li style={{ marginBottom: '10px' }}>📧 support@bookverse.com</li>
                        <li style={{ marginBottom: '10px' }}>📞 +91 70486 68352</li>
                        <li style={{ marginBottom: '10px' }}>📞 +91 94088 81488</li>
                        <li style={{ marginBottom: '10px' }}>📞 +91 99242 38627</li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '20px', fontSize: '16px' }}>Follow Us</h4>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <a href="#" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: '20px' }}>Twitter</a>
                        <a href="#" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: '20px' }}>Instagram</a>
                    </div>
                </div>
            </div>

            <div style={{
                marginTop: '60px',
                paddingTop: '30px',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                textAlign: 'center',
                opacity: 0.5,
                fontSize: '12px'
            }}>
                &copy; {new Date().getFullYear()} Bookverse. All rights reserved. Designed for College Project.
            </div>
        </footer>
    );
}

export default Footer;
