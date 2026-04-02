const mongoose = require("mongoose");

const dbconnect = () => {
  mongoose.connect('mongodb+srv://organics:Heer2005@cluster0.bp0a5oh.mongodb.net/bookstore')
    .then(() => {
      console.log('Database is connected to MongoDB Atlas');
    })
    .catch((err) => {
      console.log('MongoDB connection error:', err);
    })
}
module.exports = dbconnect;