const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

exports.createRequest = async (req, res) => {
  try {
    const { organization, contactPhone, email, description } = req.body;

    if (!organization || !contactPhone || !email || !description) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newRequest = await prisma.fundingRequest.create({
      data: {
        organization,
        contactPhone,
        email,
        description
      }
    });

    res.status(201).json({ message: 'Request submitted successfully', data: newRequest });
  } catch (error) {
    console.error('Error submitting funding request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const requests = await prisma.fundingRequest.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.status(200).json(requests);
  } catch (error) {
    console.error('Error fetching funding requests:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
