import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Payment() {
    const [book, setBook] = useState(null);
    const [paid, setPaid] = useState(false);
    const [paymentData, setPaymentData] = useState({
        cardNumber: '',
        expiry: '',
        cvv: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        const selected = localStorage.getItem('selectedBook');
        if (selected) {
            setBook(JSON.parse(selected));
        } else {
            navigate('/collection');
        }
    }, [navigate]);

    const handleInputChange = (e) => {
        let { name, value } = e.target;

        if (name === 'cardNumber') {
            // Allow only numbers and format with spaces every 4 digits
            value = value.replace(/\D/g, '').substring(0, 16);
            value = value.match(/.{1,4}/g)?.join(' ') || value;
        } else if (name === 'cvv') {
            // Allow only numbers and max 3 digits
            value = value.replace(/\D/g, '').substring(0, 3);
        } else if (name === 'expiry') {
            // Auto-format MM/YY
            value = value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            value = value.substring(0, 5);
        }

        setPaymentData({ ...paymentData, [name]: value });
    };

    const handlePay = async (e) => {
        e.preventDefault();

        // Validations (stripping spaces for length check)
        const rawCard = paymentData.cardNumber.replace(/\s/g, '');
        if (rawCard.length !== 16) {
            alert('Card number must be exactly 16 digits.');
            return;
        }

        // Strict Expiry Validation
        if (paymentData.expiry.length !== 5) {
            alert('Please enter a valid expiry date (MM/YY).');
            return;
        }
        const [m, y] = paymentData.expiry.split('/');
        const month = parseInt(m, 10);
        const year = parseInt('20' + y, 10);
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        if (month < 1 || month > 12) {
            alert('Invalid month! Please enter a value between 01 and 12.');
            return;
        }
        if (year < currentYear || (year === currentYear && month < currentMonth)) {
            alert('This card has expired! Please use a valid card.');
            return;
        }

        if (paymentData.cvv.length !== 3) {
            alert('CVV must be exactly 3 digits.');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('Your session has expired. Please login again.');
                navigate('/login');
                return;
            }

            await axios.post('http://localhost:2007/api/payments', {
                bookId: book._id,
                cardNumber: rawCard,
                price: book.Price
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setPaid(true);
            localStorage.removeItem('selectedBook');
            setTimeout(() => {
                navigate('/orders');
            }, 3000);
        } catch (error) {
            console.error('Payment Error Details:', error);
            const serverMsg = error.response?.data?.message;
            alert(serverMsg || 'Payment failed. Please check if you are logged in correctly.');
        }
    };

    if (!book) return <div className="empty">Loading order...</div>;

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
            <div className="panel" style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
                {!paid ? (
                    <>
                        <h2 style={{ fontFamily: 'Playfair Display' }}>Checkout</h2>
                        <div style={{ display: 'flex', gap: '20px', textAlign: 'left', margin: '30px 0', padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px' }}>
                            <img src={book.Image} alt={book.Booktitle} style={{ width: '100px', height: '140px', objectFit: 'cover', borderRadius: '10px' }} />
                            <div>
                                <h3>{book.Booktitle}</h3>
                                <p style={{ opacity: 0.7 }}>by {book.Authorname}</p>
                                <p style={{ fontSize: '20px', color: 'var(--gold)', fontWeight: 'bold' }}>₹ {book.Price}</p>
                            </div>
                        </div>

                        <form onSubmit={handlePay} style={{ margin: '30px 0' }}>
                            <div className="group" style={{ textAlign: 'left' }}>
                                <label>CARD NUMBER</label>
                                <input
                                    name="cardNumber"
                                    value={paymentData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="XXXX XXXX XXXX XXXX"
                                    maxLength="19"
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div className="group" style={{ textAlign: 'left' }}>
                                    <label>EXPIRY (MM/YY)</label>
                                    <input
                                        name="expiry"
                                        value={paymentData.expiry}
                                        onChange={handleInputChange}
                                        placeholder="MM/YY"
                                        maxLength="5"
                                        required
                                    />
                                </div>
                                <div className="group" style={{ textAlign: 'left' }}>
                                    <label>CVV</label>
                                    <input
                                        name="cvv"
                                        value={paymentData.cvv}
                                        onChange={handleInputChange}
                                        placeholder="XXX"
                                        maxLength="3"
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="submit">Confirm Payment</button>
                        </form>
                    </>
                ) : (
                    <div style={{ padding: '60px 0' }}>
                        <h1 style={{ color: '#22c55e' }}>Payment Successful!</h1>
                        <p style={{ fontSize: '18px', opacity: 0.8, marginTop: '20px' }}>Your literary journey starting soon...</p>
                        <p style={{ marginTop: '10px' }}>Redirecting to collection...</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Payment;
