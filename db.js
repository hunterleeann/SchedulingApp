const { disconnect } = require("process");
const { prisma } = require("./common");

const createNewUser = async (first_name, last_name, email) => {
  const response = await prisma.User.create({
    //create user with data from input
    data: {
      first_name,
      last_name,
      email,
    },
  });
  return response;
};

const addEventToUser = async (email, first_name, last_name) => {
  const response = await prisma.User.update({
    where: {
      email,
    },
    data: {
      first_name,
      last_name,
    },
  });
  return response;
};

const setAppointment = async (date, description, booked, emailId) => {
  const response = await prisma.eventInformation.create({
    data: {
      date,
      description,
      booked, //Switch time to booked to remove time slot from list
      user: {
        connect: {
          email: emailId, //connect with user email to allow for storing user data
        },
      },
    },
  });
  return response;
};

const findUser = async (email) => {
  const customer = await prisma.User.findUnique({ 
    where: { email },
  });
  return customer;
};

// const setAppointment = async (date, description, booked, emailId)

module.exports = { createNewUser, setAppointment, findUser, addEventToUser };
