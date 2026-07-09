const prisma = require('../config/db');

async function findUserByEmail(email) {
  return await prisma.user.findFirst({
    where: { email: email.toLowerCase() }
  });
}

async function createUser(userData) {
  return await prisma.user.create({
    data: {
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: userData.password, // In a real app, hash this
      phone: userData.phone || ''
    }
  });
}

module.exports = {
  findUserByEmail,
  createUser
};
