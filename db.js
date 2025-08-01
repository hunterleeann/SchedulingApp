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

const setAppointment = async (date, description, booked, emailId) => {
  const response = await prisma.eventInformation.create({
    data: {
      date,
      description,
      booked,
      user: {  
        connect: {
          email: emailId, 
        },
      },
    },
  });
  return response;
};

module.exports = { createNewUser, setAppointment};
