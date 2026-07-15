const express = require("express");
const { body, validationResult } = require("express-validator");

const path = require("node:path");

const app = express();
const indexRouter = require("./routes/usersRouter");
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
