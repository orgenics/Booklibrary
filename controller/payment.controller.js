const Payment = require('../modal/payment.modal');

exports.processPayment = async (req, res) => {
    console.log("Payment Request Received Body:", req.body);
    console.log("User from Token:", req.user);
    try {
        const { bookId, cardNumber, price } = req.body;
        const userId = req.user.id;

        const payment = await Payment.create({
            userId,
            bookId,
            cardNumber,
            price
        });

        console.log("Payment recorded successfully:", payment._id);
        res.status(201).json({ success: true, message: "Payment recorded successfully", payment });
    } catch (err) {
        console.error("Payment Process Error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.getMyPayments = async (req, res) => {
    try {
        const userId = req.user.id;
        const payments = await Payment.find({ userId }).populate('bookId');
        res.status(200).json({ success: true, payments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate('userId').populate('bookId');
        res.status(200).json({ success: true, payments });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
