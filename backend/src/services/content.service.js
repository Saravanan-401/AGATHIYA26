const prisma = require('../config/db');

async function getFullContent() {
  const slides = await prisma.slide.findMany();
  const monthlyMissions = await prisma.monthlyMission.findMany();
  const fundraisers = await prisma.fundraiser.findMany();
  const causesRaw = await prisma.cause.findMany();

  // Parse causes stringified JSON image arrays
  const causes = causesRaw.map(cause => {
    let sliderImages = [];
    let gridImages = [];
    try {
      sliderImages = JSON.parse(cause.sliderImages);
    } catch (e) {
      sliderImages = [cause.sliderImages];
    }
    try {
      gridImages = JSON.parse(cause.gridImages);
    } catch (e) {
      gridImages = [cause.gridImages];
    }
    return {
      ...cause,
      sliderImages,
      gridImages
    };
  });

  return {
    slides,
    monthlyMissions,
    fundraisers,
    causes
  };
}

async function updateFullContent(data) {
  // Update slides if provided
  if (data.slides) {
    await prisma.slide.deleteMany();
    for (const slide of data.slides) {
      await prisma.slide.create({
        data: {
          title: slide.title,
          text: slide.text,
          image: slide.image,
          campaignId: slide.campaignId,
          btnText: slide.btnText
        }
      });
    }
  }

  // Update monthlyMissions if provided
  if (data.monthlyMissions) {
    await prisma.monthlyMission.deleteMany();
    for (const mission of data.monthlyMissions) {
      await prisma.monthlyMission.create({
        data: {
          title: mission.title,
          text: mission.text,
          raised: Number(mission.raised),
          target: Number(mission.target),
          campaignId: mission.campaignId,
          image: mission.image
        }
      });
    }
  }

  // Update fundraisers if provided
  if (data.fundraisers) {
    await prisma.fundraiser.deleteMany();
    for (const fund of data.fundraisers) {
      await prisma.fundraiser.create({
        data: {
          title: fund.title,
          text: fund.text,
          image: fund.image,
          raised: Number(fund.raised),
          target: Number(fund.target),
          donors: Number(fund.donors),
          daysLeft: Number(fund.daysLeft),
          campaignId: fund.campaignId
        }
      });
    }
  }

  // Update causes if provided
  if (data.causes) {
    await prisma.cause.deleteMany();
    for (const cause of data.causes) {
      await prisma.cause.create({
        data: {
          slug: cause.slug,
          title: cause.title,
          category: cause.category,
          price: Number(cause.price),
          unit: cause.unit,
          description: cause.description,
          whatIsGiven: cause.whatIsGiven,
          sliderImages: Array.isArray(cause.sliderImages) ? JSON.stringify(cause.sliderImages) : JSON.stringify([cause.sliderImages]),
          gridImages: Array.isArray(cause.gridImages) ? JSON.stringify(cause.gridImages) : JSON.stringify([cause.gridImages])
        }
      });
    }
  }

  return { success: true };
}

module.exports = {
  getFullContent,
  updateFullContent
};
