import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav style={{ padding: '20px', background: 'var(--glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderRadius: '20px' }}>
            <Link to="/" style={{ fontSize: '24px', fontWeight: 'bold', textDecoration: 'none', color: 'var(--gold)' }}>Bookverse</Link>
            <div>
                <Link to="/" style={{ margin: '0 15px', textDecoration: 'none', color: 'white' }}>Home</Link>
                <Link to="/collection" style={{ margin: '0 15px', textDecoration: 'none', color: 'white' }}>Collection</Link>
                <Link to="/contact" style={{ margin: '0 15px', textDecoration: 'none', color: 'white' }}>Contact</Link>
                {user && user.role === 'admin' ? (
                    <>
                        <Link to="/admin" style={{ margin: '0 15px', textDecoration: 'none', color: 'var(--gold)' }}>Dashboard</Link>
                        <Link to="/admin/sales" style={{ margin: '0 15px', textDecoration: 'none', color: 'var(--gold)' }}>Sales</Link>
                    </>
                ) : user && (
                    <>
                        <Link to="/orders" style={{ margin: '0 15px', textDecoration: 'none', color: 'white' }}>My Orders</Link>
                        <Link to="/wishlist" style={{ margin: '0 15px', textDecoration: 'none', color: '#ef4444' }}>♥ Wishlist</Link>
                    </>
                )}
                {user ? (
                    <span style={{ marginLeft: '15px' }}>
                        <span style={{ marginRight: '10px', opacity: 0.7 }}>Hello, {user.name}</span>
                        <button onClick={handleLogout} className="delete" style={{ padding: '8px 15px', borderRadius: '10px', cursor: 'pointer' }}>Logout</button>
                    </span>
                ) : (
                    <>
                        <Link to="/login" style={{ margin: '0 15px', textDecoration: 'none', color: 'white' }}>Login</Link>
                        <Link to="/signup" className="submit" style={{ padding: '10px 20px', borderRadius: '15px', textDecoration: 'none', color: 'black' }}>Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
