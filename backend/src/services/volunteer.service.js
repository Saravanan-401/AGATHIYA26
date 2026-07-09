const prisma = require('../config/db');

async function getVolunteerStats() {
  let stats = await prisma.volunteerDashboard.findFirst();
  if (!stats) {
    stats = await prisma.volunteerDashboard.create({
      data: {
        volunteerHours: 1450.5,
        eventsCompleted: 12,
        tasksPending: 8,
        volunteerRating: 4.8
      }
    });
  }

  // Calculate actual registered volunteer counts dynamically
  const activeCount = await prisma.volunteer.count();
  
  const currentMonthStart = new Date();
  currentMonthStart.setDate(1);
  currentMonthStart.setHours(0, 0, 0, 0);
  const newCount = await prisma.volunteer.count({
    where: {
      joinedAt: {
        gte: currentMonthStart
      }
    }
  });

  return {
    ...stats,
    activeVolunteers: activeCount,
    newVolunteers: newCount
  };
}

async function updateVolunteerStats(data) {
  let stats = await prisma.volunteerDashboard.findFirst();
  if (!stats) {
    stats = await prisma.volunteerDashboard.create({ data: {} });
  }
  
  return await prisma.volunteerDashboard.update({
    where: { id: stats.id },
    data: {
      volunteerHours: data.volunteerHours !== undefined ? Number(data.volunteerHours) : undefined,
      eventsCompleted: data.eventsCompleted !== undefined ? Number(data.eventsCompleted) : undefined,
      tasksPending: data.tasksPending !== undefined ? Number(data.tasksPending) : undefined,
      volunteerRating: data.volunteerRating !== undefined ? Number(data.volunteerRating) : undefined
    }
  });
}

async function registerVolunteer(data) {
  if (!data.name || !data.email || !data.phone) {
    throw new Error('Name, email, and phone are required');
  }

  // Check if already registered
  const exists = await prisma.volunteer.findUnique({
    where: { email: data.email.toLowerCase() }
  });

  if (exists) {
    return exists;
  }

  return await prisma.volunteer.create({
    data: {
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      skills: Array.isArray(data.skills) ? data.skills.join(', ') : (data.skills || '')
    }
  });
}

async function getVolunteersList() {
  return await prisma.volunteer.findMany({
    orderBy: { joinedAt: 'desc' }
  });
}

module.exports = {
  getVolunteerStats,
  updateVolunteerStats,
  registerVolunteer,
  getVolunteersList
};
