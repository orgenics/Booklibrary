const BookStore = require('../modal/bookstore.modal')

exports.getALLBook = async (req, res) => {
    try {
        let books = await BookStore.find();
        return res.status(200).json({ success: true, books });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}

exports.addbook = async (req, res) => {
    try {
        let book = await BookStore.create(req.body);
        return res.status(201).json({ success: true, book });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}

exports.deletebook = async (req, res) => {
    try {
        let id = req.params.id;
        let book = await BookStore.findById(id);
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }
        await BookStore.findByIdAndDelete(id);
        return res.status(200).json({ success: true, message: "Book deleted successfully" });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}

exports.editbook = async (req, res) => {
    try {
        let book = await BookStore.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }
        return res.status(200).json({ success: true, book });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}

exports.updatebook = async (req, res) => {
    try {
        let book = await BookStore.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" });
        }
        book = await BookStore.findByIdAndUpdate(book._id, req.body, { new: true });
        return res.status(200).json({ success: true, book });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
}