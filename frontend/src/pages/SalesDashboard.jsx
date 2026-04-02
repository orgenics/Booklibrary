import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SalesDashboard() {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSales = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:2007/api/payments/all', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.success) {
                    setSales(response.data.payments);
                }
            } catch (error) {
                console.error('Error fetching sales:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSales();
    }, []);

    const totalRevenue = sales.reduce((acc, curr) => acc + curr.price, 0);

    return (
        <div style={{ maxWidth: '1200px', margin: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontFamily: 'Playfair Display', fontSize: '40px' }}>Sales Analytics</h1>
                <div className="panel" style={{ padding: '15px 30px' }}>
                    <span style={{ opacity: 0.6, fontSize: '14px' }}>TOTAL REVENUE</span>
                    <h2 style={{ color: 'var(--gold)', margin: 0 }}>₹ {totalRevenue}</h2>
                </div>
            </div>

            <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '20px' }}>USER</th>
                            <th style={{ padding: '20px' }}>BOOK</th>
                            <th style={{ padding: '20px' }}>DATE</th>
                            <th style={{ padding: '20px' }}>PRICE</th>
                            <th style={{ padding: '20px' }}>STATUS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" className="empty" style={{ padding: '40px' }}>Loading analytics...</td></tr>
                        ) : sales.length === 0 ? (
                            <tr><td colSpan="5" className="empty" style={{ padding: '40px' }}>No sales recorded yet.</td></tr>
                        ) : (
                            sales.map((sale) => (
                                <tr key={sale._id} style={{ borderBottom: '1px solid var(--line)' }}>
                                    <td style={{ padding: '20px' }}>
                                        <div style={{ fontWeight: 'bold' }}>{sale.userId?.name}</div>
                                        <div style={{ fontSize: '12px', opacity: 0.6 }}>{sale.userId?.email}</div>
                                    </td>
                                    <td style={{ padding: '20px' }}>{sale.bookId?.Booktitle}</td>
                                    <td style={{ padding: '20px' }}>{new Date(sale.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '20px', color: 'var(--gold)' }}>₹ {sale.price}</td>
                                    <td style={{ padding: '20px' }}>
                                        <span className="lang" style={{ background: '#22c55e' }}>{sale.status}</span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default SalesDashboard;
