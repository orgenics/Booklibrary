import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookCollection from './pages/BookCollection';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import Payment from './pages/Payment';
import Orders from './pages/Orders';
import SalesDashboard from './pages/SalesDashboard';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Wishlist from './pages/Wishlist';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const loginUser = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData.user));
    localStorage.setItem('token', userData.token);
    setUser(userData.user);
  };

  const logoutUser = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} onLogout={logoutUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<BookCollection />} />
        <Route path="/login" element={<Login onLogin={loginUser} />} />
        <Route path="/signup" element={<Signup onLogin={loginUser} />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/orders" element={<Orders />} />
        <Route
          path="/admin"
          element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin/sales"
          element={user && user.role === 'admin' ? <SalesDashboard /> : <Navigate to="/login" />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={user ? <Wishlist /> : <Navigate to="/login" />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
