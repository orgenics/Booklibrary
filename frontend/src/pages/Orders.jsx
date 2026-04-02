import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Orders() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:2007/api/payments/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.success) {
                    setPayments(response.data.payments);
                }
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div style={{ maxWidth: '1000px', margin: 'auto' }}>
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: '40px', marginBottom: '30px' }}>My Orders</h1>

            {loading ? (
                <div className="empty">Loading your library...</div>
            ) : payments.length === 0 ? (
                <div className="panel" style={{ textAlign: 'center' }}>
                    <h3>No books purchased yet.</h3>
                    <p>Start your cinematic journey in the collection.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '20px' }}>
                    {payments.map((pay) => (
                        <div key={pay._id} className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <img src={pay.bookId?.Image} alt="" style={{ width: '60px', height: '80px', objectFit: 'cover', borderRadius: '10px' }} />
                                <div>
                                    <h3 style={{ margin: 0 }}>{pay.bookId?.Booktitle}</h3>
                                    <p style={{ margin: 0, opacity: 0.6 }}>Purchased on {new Date(pay.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span className="lang" style={{ background: '#22c55e' }}>{pay.status}</span>
                                <p style={{ color: 'var(--gold)', fontWeight: 'bold', fontSize: '20px', margin: '10px 0 0' }}>₹ {pay.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Orders;
