const express = require("express");
const router = express.Router();
const { toggleWishlist, getWishlist } = require("../controller/wishlist.controller");
const { isAuthenticated } = require("../middleware/auth");

router.post("/toggle", isAuthenticated, toggleWishlist);
router.get("/my", isAuthenticated, getWishlist);

module.exports = router;
