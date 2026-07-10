const prisma = require('../config/db');

let contentVersion = Date.now();

function getContentVersion() {
  return contentVersion;
}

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

  const blogPosts = await prisma.blogPost.findMany();
  const faqs = await prisma.fAQ.findMany();
  const partners = await prisma.partner.findMany();

  return {
    slides,
    monthlyMissions,
    fundraisers,
    causes,
    blogPosts,
    faqs,
    partners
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

  // Update blog posts if provided
  if (data.blogPosts) {
    await prisma.blogPost.deleteMany();
    for (const post of data.blogPosts) {
      await prisma.blogPost.create({
        data: {
          slug: post.slug,
          title: post.title,
          date: post.date,
          author: post.author,
          image: post.image,
          excerpt: post.excerpt,
          campaignId: post.campaignId,
          campaignTitle: post.campaignTitle,
          content: post.content
        }
      });
    }
  }

  // Update FAQs if provided
  if (data.faqs) {
    await prisma.fAQ.deleteMany();
    for (const faq of data.faqs) {
      await prisma.fAQ.create({
        data: {
          question: faq.question,
          answer: faq.answer
        }
      });
    }
  }

  // Update partners if provided
  if (data.partners) {
    await prisma.partner.deleteMany();
    for (const partner of data.partners) {
      await prisma.partner.create({
        data: {
          name: partner.name,
          image: partner.image
        }
      });
    }
  }

  contentVersion = Date.now();
  return { success: true };
}

module.exports = {
  getFullContent,
  updateFullContent,
  getContentVersion
};
