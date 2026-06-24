require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use(express.static("public"));

const chatRoutes = require("./routes/chatRoutes");

app.use(chatRoutes);

app.listen(3000, () => {
  console.log("Server running");
});
