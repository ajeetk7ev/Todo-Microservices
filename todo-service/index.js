const express = require("express");
const mongoose = require("mongoose");

const todoRoutes = require("./routes/todo.routes");

const app = express();
app.use(express.json());

app.use("/todos", todoRoutes);

mongoose.connect("mongodb://localhost:27017/todo-db")
  .then(() => console.log("Todo DB connected"))
  .catch(err => console.error(err));

app.listen(4002, () => {
  console.log("Todo Service running on port 4002");
});
