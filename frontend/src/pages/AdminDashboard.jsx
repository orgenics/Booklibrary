import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import EditBookModal from '../components/EditBookModal';

const API_BASE_URL = 'http://localhost:2007/api/books';

function AdminDashboard() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [messages, setMessages] = useState([]);
    const [view, setView] = useState('books'); // 'books' or 'messages'
    const [editingBook, setEditingBook] = useState(null);
    const [formData, setFormData] = useState({
        Booktitle: '',
        Authorname: '',
        Desc: '',
        Image: '',
        Language: 'English',
        Price: ''
    });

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

    const fetchMessages = async () => {
        try {
            const response = await axios.get('http://localhost:2007/api/contact/messages');
            if (response.data.success) {
                setMessages(response.data.messages);
            }
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    useEffect(() => {
        fetchBooks();
        fetchMessages();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleAddBook = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${API_BASE_URL}/add-book`, formData, getAuthConfig());
            if (response.data.success) {
                fetchBooks();
                setFormData({
                    Booktitle: '',
                    Authorname: '',
                    Desc: '',
                    Image: '',
                    Language: 'English',
                    Price: ''
                });
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Error adding book');
            console.error('Error adding book:', error);
        }
    };

    const handleDeleteBook = async (id) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            try {
                const response = await axios.get(`${API_BASE_URL}/Deletebook/${id}`, getAuthConfig());
                if (response.data.success) {
                    fetchBooks();
                }
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting book');
                console.error('Error deleting book:', error);
            }
        }
    };

    const openEditModal = (book) => {
        setEditingBook(book);
    };

    const closeEditModal = () => {
        setEditingBook(null);
    };

    const handleUpdateBook = async (updatedBook) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/update-book/${updatedBook._id}`, updatedBook, getAuthConfig());
            if (response.data.success) {
                fetchBooks();
                closeEditModal();
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating book');
            console.error('Error updating book:', error);
        }
    };

    return (
        <div className="admin-container">
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <button
                    onClick={() => setView('books')}
                    className="submit"
                    style={{
                        flex: 'none',
                        width: '200px',
                        background: view === 'books' ? 'linear-gradient(135deg, var(--gold), #fff)' : 'var(--glass)',
                        color: view === 'books' ? '#000' : '#fff'
                    }}
                >
                    Manage Books
                </button>
                <button
                    onClick={() => setView('messages')}
                    className="submit"
                    style={{
                        flex: 'none',
                        width: '200px',
                        background: view === 'messages' ? 'linear-gradient(135deg, var(--gold), #fff)' : 'var(--glass)',
                        color: view === 'messages' ? '#000' : '#fff'
                    }}
                >
                    User Messages
                </button>
            </div>

            {view === 'books' ? (
                <>
                    <div className="hero">
                        <div>
                            <h1>Admin Dashboard</h1>
                            <p>Exclusively for curators. Manage the Bookverse digital library with absolute control.</p>
                        </div>

                        <div className="panel">
                            <h2>Add a New Book</h2>
                            <form onSubmit={handleAddBook}>
                                <div className="group">
                                    <label>TITLE</label>
                                    <input name="Booktitle" value={formData.Booktitle} onChange={handleInputChange} required />
                                </div>
                                <div className="group">
                                    <label>AUTHOR</label>
                                    <input name="Authorname" value={formData.Authorname} onChange={handleInputChange} required />
                                </div>
                                <div className="group">
                                    <label>DESCRIPTION</label>
                                    <input name="Desc" value={formData.Desc} onChange={handleInputChange} required />
                                </div>
                                <div className="group">
                                    <label>IMAGE URL</label>
                                    <input type="url" name="Image" value={formData.Image} onChange={handleInputChange} required />
                                </div>
                                <div className="group">
                                    <label>LANGUAGE</label>
                                    <select name="Language" value={formData.Language} onChange={handleInputChange}>
                                        <option value="English">English</option>
                                        <option value="Hindi">Hindi</option>
                                        <option value="Gujarati">Gujarati</option>
                                    </select>
                                </div>
                                <div className="group">
                                    <label>PRICE</label>
                                    <input type="number" name="Price" value={formData.Price} onChange={handleInputChange} required />
                                </div>
                                <button type="submit" className="submit">Add to Collection</button>
                            </form>
                        </div>
                    </div>

                    <div className="divider"></div>

                    <div className="gallery">
                        {loading ? (
                            <div className="empty">Loading collection...</div>
                        ) : books.length === 0 ? (
                            <div className="empty">No books in the collection</div>
                        ) : (
                            books.map((book) => (
                                <BookCard
                                    key={book._id}
                                    book={book}
                                    onDelete={handleDeleteBook}
                                    onEdit={() => openEditModal(book)}
                                    isAdmin={true}
                                />
                            ))
                        )}
                    </div>
                </>
            ) : (
                <div className="gallery" style={{ gridTemplateColumns: '1fr' }}>
                    {messages.length === 0 ? (
                        <div className="empty">No messages from users yet.</div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg._id} className="panel" style={{ marginBottom: '20px', padding: '30px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                    <h3 style={{ margin: 0, color: 'var(--gold)' }}>{msg.subject}</h3>
                                    <span style={{ fontSize: '12px', opacity: 0.6 }}>{new Date(msg.createdAt).toLocaleString()}</span>
                                </div>
                                <p style={{ margin: '5px 0', fontWeight: 'bold' }}>From: {msg.name} ({msg.email})</p>
                                <div className="divider" style={{ margin: '15px 0' }}></div>
                                <p style={{ opacity: 0.8, lineHeight: '1.6' }}>{msg.message}</p>
                            </div>
                        ))
                    )}
                </div>
            )}

            {editingBook && (
                <EditBookModal
                    book={editingBook}
                    onClose={closeEditModal}
                    onUpdate={handleUpdateBook}
                />
            )}
        </div>
    );
}

export default AdminDashboard;
