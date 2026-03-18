// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const path = require("path");

// const app = express();
// connectDB();

// app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
// app.use(express.json());

// // Static folder voor opgeslagen PDF's
// app.use("/invoices", express.static(path.join(__dirname, "invoices")));

// // Routes
// app.use("/api/items", require("./routes/itemRoutes"));
// app.use("/api/customers", require("./routes/customerRoutes"));
// app.use("/api/invoices", require("./routes/invoiceRoutes"));

// app.listen(process.env.PORT, () => {
//   console.log(`Server running on port ${process.env.PORT}`);
// });

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

const app = express();

connectDB();

app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true                 // if using cookies or auth
}));
app.use(express.json());

app.use("/invoices", express.static(path.join(__dirname, "invoices")));

app.use("/api/items", require("./routes/itemRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/invoices", require("./routes/invoiceRoutes"));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});