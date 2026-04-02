const express = require("express");
const dbconnect = require("./config/db.connect");
const cors = require("cors");
const app = express();
let port = 2007;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/books", require("./routes/book.routes"));
app.use("/api/payments", require("./routes/payment.routes"));
app.use("/api/contact", require("./routes/contact.routes"));
app.use("/api/wishlist", require("./routes/wishlist.routes"));

dbconnect();

app.listen(port, () => {
    console.log(`server is starting http://localhost:${port} `);
})