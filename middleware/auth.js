const jwt = require('jsonwebtoken');
const JWT_SECRET = 'bookverse_secret_key_123';

exports.isAuthenticated = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];

    if (!token) {
        console.log("No token provided in Auth header");
        return res.status(401).json({ success: false, message: "No token, authorization denied" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.log("Token Verification Failed:", err.message);
        res.status(401).json({ success: false, message: "Token is not valid" });
    }
};

exports.isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ success: false, message: "Access denied: Admin only" });
    }
};
