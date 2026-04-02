const Contact = require("../modal/contact.modal");

const submitMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const newMessage = new Contact({ name, email, subject, message });
        await newMessage.save();
        res.status(201).json({ success: true, message: "Message sent successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getAllMessages = async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, messages });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { submitMessage, getAllMessages };
