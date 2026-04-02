import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h1 style={{ fontSize: '80px', fontFamily: 'Playfair Display', background: 'linear-gradient(90deg, #fff, var(--gold))', WebkitBackgroundClip: 'text', color: 'transparent', margin: 0 }}>Unwrap Infinity</h1>
            <p style={{ fontSize: '24px', opacity: 0.8, maxWidth: '700px', margin: '30px auto' }}>Step into a digital museum of literary masterpieces. Browse our curated collection of works that span generations and genres.</p>
            <div style={{ marginTop: '50px' }}>
                <Link to="/collection" className="submit" style={{ padding: '20px 50px', borderRadius: '30px', textDecoration: 'none', color: 'black', fontSize: '18px', fontWeight: 'bold' }}>Explore Collection</Link>
            </div>

            <div style={{ marginTop: '120px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }}>
                <div className="panel" style={{ padding: '30px' }}>
                    <h3 style={{ color: 'var(--gold)' }}>Curated Content</h3>
                    <p>Every book is selected for its timeless value and cinematic appeal.</p>
                </div>
                <div className="panel" style={{ padding: '30px' }}>
                    <h3 style={{ color: 'var(--gold)' }}>Exclusive Access</h3>
                    <p>Join as a member to manage your personal digital bookshelf.</p>
                </div>
                <div className="panel" style={{ padding: '30px' }}>
                    <h3 style={{ color: 'var(--gold)' }}>Global Reach</h3>
                    <p>Works from different languages and cultures, all in one place.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
