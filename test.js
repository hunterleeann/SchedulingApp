const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  try {
    const createNewUser = await prisma.User.create({
      data: {
        first_name: "Test",
        last_name: "User",
        phone_number: "2234567890",
      },
    });
    console.log("User created:", createNewUser);
  } catch (error) {
    console.error("Error creating user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
