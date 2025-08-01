const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000;
const morgan = require("morgan");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { prisma } = require("./common");




app.listen(PORT, () => {
  console.log(`I am listening on port number ${PORT}`);
});
