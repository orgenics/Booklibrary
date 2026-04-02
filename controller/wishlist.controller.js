const Wishlist = require("../modal/wishlist.modal");
const mongoose = require("mongoose");

const toggleWishlist = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.id);
        const { bookId } = req.body;
        const bookObjId = new mongoose.Types.ObjectId(bookId);

        const existing = await Wishlist.findOne({ userId: userId, bookId: bookObjId });
        if (existing) {
            await Wishlist.deleteOne({ _id: existing._id });
            return res.status(200).json({ success: true, message: "Removed from wishlist" });
        }

        const item = new Wishlist({ userId: userId, bookId: bookObjId });
        await item.save();
        res.status(201).json({ success: true, message: "Added to wishlist!" });
    } catch (error) {
        console.error("Wishlist toggle error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const getWishlist = async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.id);
        const items = await Wishlist.find({ userId: userId }).populate("bookId");
        const books = items.map(item => item.bookId).filter(Boolean);
        res.status(200).json({ success: true, books });
    } catch (error) {
        console.error("Wishlist get error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { toggleWishlist, getWishlist };
