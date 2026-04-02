const express = require("express");
const router = express.Router();
const { submitMessage, getAllMessages } = require("../controller/contact.controller");
// Assuming there might be an auth middleware for admin
// const { isAdmin } = require("../middleware/auth"); 

router.post("/submit", submitMessage);
router.get("/messages", getAllMessages); // In a real app, protect this with isAdmin

module.exports = router;
