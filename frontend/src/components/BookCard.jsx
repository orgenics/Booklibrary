import React from 'react';

function BookCard({ book, onDelete, onEdit, onBuy, onWishlist, isAdmin }) {
    return (
        <div className="book">
            <img src={book.Image} alt={book.Booktitle} />
            <h3>{book.Booktitle}</h3>
            <div className="author">by {book.Authorname}</div>
            <div className="desc">{book.Desc}</div>
            <div className="meta">
                <span className="lang">{book.Language}</span>
                <span className="price">₹ {book.Price}</span>
            </div>
            <div className="actions">
                {isAdmin ? (
                    <>
                        <button className="edit" onClick={onEdit}>Edit</button>
                        <button className="delete" onClick={() => onDelete(book._id)}>Delete</button>
                    </>
                ) : (
                    <>
                        <button className="submit" onClick={onBuy} style={{ flex: 1, margin: 0, padding: '12px' }}>Unlock Now</button>
                        {onWishlist && (
                            <button
                                onClick={onWishlist}
                                style={{
                                    padding: '12px 16px',
                                    borderRadius: '18px',
                                    border: '1px solid var(--line)',
                                    background: 'rgba(255,255,255,.08)',
                                    color: '#ef4444',
                                    fontSize: '18px',
                                    cursor: 'pointer',
                                    transition: '.3s'
                                }}
                                title="Add to Wishlist"
                            >
                                ♥
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default BookCard;
