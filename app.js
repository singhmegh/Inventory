const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/inventoryDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/product");

app.use("/", authRoutes);
app.use("/", productRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
