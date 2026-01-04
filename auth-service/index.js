const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);

mongoose.connect("mongodb://localhost:27017/auth-db")
  .then(() => console.log("Auth DB connected"))
  .catch(err => console.error(err));

app.listen(4001, () => {
  console.log("Auth Service running on port 4001");
});
