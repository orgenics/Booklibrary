const express = require('express');
const routers = express.Router();

const { getALLBook, addbook, deletebook, editbook, updatebook } = require('../controller/book.controller');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

routers.get("/", getALLBook)
routers.post("/add-book", isAuthenticated, isAdmin, addbook)
routers.get("/Deletebook/:id", isAuthenticated, isAdmin, deletebook)
routers.get("/Editbook/:id", isAuthenticated, isAdmin, editbook)
routers.post("/update-book/:id", isAuthenticated, isAdmin, updatebook)


module.exports = routers;