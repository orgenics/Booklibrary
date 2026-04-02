import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import EditBookModal from '../components/EditBookModal';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = 'http://localhost:2007/api/books';

function BookCollection() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const [editingBook, setEditingBook] = useState(null);
    const [search, setSearch] = useState('');
    const [langFilter, setLangFilter] = useState('All');
    const navigate = useNavigate();

    const getAuthConfig = () => {
        const token = localStorage.getItem('token');
        return {
            headers: { Authorization: `Bearer ${token}` }
        };
    };

    const fetchBooks = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/`);
            if (response.data.success) {
                setBooks(response.data.books);
            }
        } catch (error) {
            console.error('Error fetching books:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleDeleteBook = async (id) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            try {
                const response = await axios.get(`${API_BASE_URL}/Deletebook/${id}`, getAuthConfig());
                if (response.data.success) {
                    fetchBooks();
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting book');
            }
        }
    };

    const handleUpdateBook = async (updatedBook) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/update-book/${updatedBook._id}`, updatedBook, getAuthConfig());
            if (response.data.success) {
                fetchBooks();
                setEditingBook(null);
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating book');
        }
    };

    const handleBuy = (book) => {
        const user = localStorage.getItem('user');
        if (!user) {
            alert('Please login to buy books!');
            navigate('/login');
            return;
        }
        localStorage.setItem('selectedBook', JSON.stringify(book));
        navigate('/payment');
    };

    const handleWishlist = async (book) => {
        const u = localStorage.getItem('user');
        if (!u) {
            alert('Please login to add to wishlist!');
            navigate('/login');
            return;
        }
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:2007/api/wishlist/toggle', { bookId: book._id }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                alert(res.data.message);
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating wishlist');
        }
    };

    const filteredBooks = books.filter((book) => {
        const q = search.toLowerCase();
        const matchesSearch = book.Booktitle.toLowerCase().includes(q) || book.Authorname.toLowerCase().includes(q);
        const matchesLang = langFilter === 'All' || book.Language === langFilter;
        return matchesSearch && matchesLang;
    });

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontFamily: 'Playfair Display', fontSize: '50px' }}>The Collection</h1>
                <p style={{ opacity: 0.7 }}>Browse through our cinematic library and find your next journey.</p>
            </div>

            {/* Search & Filter Bar */}
            <div style={{
                maxWidth: '900px', margin: '0 auto 50px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center'
            }}>
                <input
                    type="text"
                    placeholder="🔍  Search by title or author..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        flex: '1 1 400px', padding: '16px 24px', borderRadius: '999px',
                        background: 'rgba(255,255,255,.1)', border: '1px solid var(--line)',
                        color: '#fff', fontSize: '15px', outline: 'none'
                    }}
                />
                <select
                    value={langFilter}
                    onChange={(e) => setLangFilter(e.target.value)}
                    style={{
                        padding: '16px 24px', borderRadius: '999px',
                        background: 'rgba(255,255,255,.1)', border: '1px solid var(--line)',
                        color: '#fff', fontSize: '14px', outline: 'none', cursor: 'pointer'
                    }}
                >
                    <option value="All">All Languages</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Gujarati">Gujarati</option>
                </select>
            </div>

            <div className="gallery">
                {loading ? (
                    <div className="empty">Loading collection...</div>
                ) : filteredBooks.length === 0 ? (
                    <div className="empty">No books match your search.</div>
                ) : (
                    filteredBooks.map((book) => (
                        <BookCard
                            key={book._id}
                            book={book}
                            onBuy={() => handleBuy(book)}
                            onWishlist={() => handleWishlist(book)}
                            isAdmin={user && user.role === 'admin'}
                            onDelete={handleDeleteBook}
                            onEdit={() => setEditingBook(book)}
                        />
                    ))
                )}
            </div>

            {editingBook && (
                <EditBookModal
                    book={editingBook}
                    onClose={() => setEditingBook(null)}
                    onUpdate={handleUpdateBook}
                />
            )}
        </div>
    );
}

export default BookCollection;
