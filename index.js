const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000;
const morgan = require("morgan");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
const { prisma } = require("./common");

const {
  createNewUser,
  setAppointment,
  findUser,
  addEventToUser,
} = require("./db");

// app.post("/signup", async (req, res, next) => {
//   try {
//     const { first_name, last_name, email } = req.body; //get user info from input
//     const response = await createNewUser(first_name, last_name, email); //awaiting response from db.js
//     res.status(200).json(response); //send 200 if created successfully
//   } catch (error) {
//     next(error);
//     console.log(error);
//   }
// });

app.post("/booking", async (req, res, next) => {
  try {
    const { first_name, last_name, email, date, description, booked, emailId } =
      req.body;
    const customer = await findUser(email); //checks if email address already in db
    if (!customer) {
      const response = await createNewUser(first_name, last_name, email); //If not in db, create user and add event

      // const customer = await addEventToUser(email, first_name, last_name);
    } else {
      const customer = await addEventToUser(email, first_name, last_name); //if in db, add event to existing user
    }
    const response = await setAppointment(date, description, booked, emailId);
    res.status(200).json(customer, response);
  } catch (error) {
    next(error);
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`I am listening on port number ${PORT}`);
});
