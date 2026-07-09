const { PrismaClient } = require('../generated/client');

const prisma = new PrismaClient({
  log: ['info', 'warn', 'error']
});

module.exports = prisma;
