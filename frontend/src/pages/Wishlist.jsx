import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { useNavigate } from 'react-router-dom';

function Wishlist() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchWishlist = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            const res = await axios.get('http://localhost:2007/api/wishlist/my', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setBooks(res.data.books);
            }
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    const handleRemove = async (book) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:2007/api/wishlist/toggle', { bookId: book._id }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                fetchWishlist();
            }
        } catch (error) {
            alert('Error removing from wishlist');
        }
    };

    const handleBuy = (book) => {
        localStorage.setItem('selectedBook', JSON.stringify(book));
        navigate('/payment');
    };

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontFamily: 'Playfair Display', fontSize: '50px' }}>My Wishlist</h1>
                <p style={{ opacity: 0.7 }}>Your saved books — ready when you are.</p>
            </div>

            <div className="gallery">
                {loading ? (
                    <div className="empty">Loading wishlist...</div>
                ) : books.length === 0 ? (
                    <div className="empty">Your wishlist is empty. Browse the collection and add books you love!</div>
                ) : (
                    books.map((book) => (
                        <div key={book._id} className="book">
                            <img src={book.Image} alt={book.Booktitle} />
                            <h3>{book.Booktitle}</h3>
                            <div className="author">by {book.Authorname}</div>
                            <div className="desc">{book.Desc}</div>
                            <div className="meta">
                                <span className="lang">{book.Language}</span>
                                <span className="price">₹ {book.Price}</span>
                            </div>
                            <div className="actions">
                                <button className="submit" onClick={() => handleBuy(book)} style={{ flex: 1, margin: 0, padding: '12px' }}>Unlock Now</button>
                                <button
                                    className="delete"
                                    onClick={() => handleRemove(book)}
                                    style={{ padding: '12px 16px', borderRadius: '18px' }}
                                    title="Remove from Wishlist"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Wishlist;
