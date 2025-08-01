const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000;
const morgan = require("morgan");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
const { prisma } = require("./common");

const { createNewUser, setAppointment } = require("./db");

app.post("/signup", async (req, res, next) => {
  try {
    const { first_name, last_name, email } = req.body; //get user info from input
    const response = await createNewUser(first_name, last_name, email); //awaiting response from db.js
    res.status(200).json(response); //send 200 if created successfully
  } catch (error) {
    next(error);
    console.log(error);
  }
});

app.post("/booking", async (req, res, next) => {
  try {
    // const { booked } = req.params;
    // const customer = await getCustomer(email);
    const { date, description, booked, emailId } = req.body;
    const response = await setAppointment(date, description, booked, emailId);
    res.status(200).json(response);
  } catch (error) {
    next(error);
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`I am listening on port number ${PORT}`);
});
