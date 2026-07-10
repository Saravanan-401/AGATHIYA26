const { PrismaClient } = require('../src/generated/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with default Agathiya CMS configuration...');

  // 1. Clear existing database entries
  await prisma.slide.deleteMany();
  await prisma.monthlyMission.deleteMany();
  await prisma.fundraiser.deleteMany();
  await prisma.cause.deleteMany();
  await prisma.user.deleteMany();
  await prisma.donation.deleteMany();

  // 2. Add default slides
  const defaultSlides = [
    {
      title: 'Feed a Hungry Child Today',
      text: 'Over 1.4 million children in India sleep hungry every night. Your small support can provide them with nutritious mid-day meals at school.',
      image: '/FD1.jpg',
      campaignId: 'food_children_01',
      btnText: 'Share a Meal'
    },
    {
      title: 'Support Slum Community Kitchens',
      text: 'Help us run community kitchens that serve hot, wholesome meals to homeless families and daily wage earners.',
      image: '/FD2.jpg',
      campaignId: 'food_kitchen_02',
      btnText: 'Feed the Hungry'
    },
    {
      title: 'Provide Dry Grocery Kits to Elderly Widows',
      text: 'Support abandoned senior citizens by funding monthly ration kits containing rice, wheat, oil, and lentils.',
      image: '/FD3.jpg',
      campaignId: 'food_elders_03',
      btnText: 'Sponsor a Ration Kit'
    }
  ];

  for (const slide of defaultSlides) {
    await prisma.slide.create({ data: slide });
  }

  // 3. Add default monthly missions
  const defaultMissions = [
    {
      title: 'School Mid-Day Meals',
      text: 'Fund freshly cooked lunches for children in rural primary schools to increase enrollment and health.',
      raised: 780000,
      target: 1000000,
      campaignId: 'monthly_school_lunch',
      image: '/FD1.jpg'
    },
    {
      title: 'Slum Feeding Missions',
      text: 'Sponsor warm dinner boxes distributed by volunteers in high-density urban slums.',
      raised: 420000,
      target: 500000,
      campaignId: 'monthly_slum_feed',
      image: '/FD2.jpg'
    },
    {
      title: 'Malnutrition Recovery Care',
      text: 'Provide high-protein formulas and therapeutic nutritional kits to babies suffering from severe wasting.',
      raised: 920000,
      target: 1200000,
      campaignId: 'monthly_malnutrition',
      image: '/FD3.jpg'
    }
  ];

  for (const mission of defaultMissions) {
    await prisma.monthlyMission.create({ data: mission });
  }

  // 4. Add default fundraisers
  const defaultFundraisers = [
    {
      title: 'Feed 500 Homeless Families in Delhi Slums for 6 Months',
      text: 'Our team is launching a daily food van to serve hot meals. We need dry ingredients and cooking fuels to run this program.',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop',
      raised: 680000,
      target: 1500000,
      donors: 324,
      daysLeft: 12,
      campaignId: 'fund_delhi_slum_feed'
    },
    {
      title: 'Emergency Food Relief for Flood-Hit Families in Assam',
      text: 'Recent heavy floods have stranded thousands. Help us deliver ready-to-eat food packets containing biscuits, dates, and clean water.',
      image: 'https://images.unsplash.com/photo-1489659639091-8b687bc4386e?q=80&w=600&auto=format&fit=crop',
      raised: 450000,
      target: 800000,
      donors: 198,
      daysLeft: 8,
      campaignId: 'fund_assam_relief'
    },
    {
      title: 'Support Old Age Shelter Community Grain Stockpile',
      text: 'We are raising funds to secure a 1-year grain supply (rice, wheat, pulses) for 120 elderly residents in our care home.',
      image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=600&auto=format&fit=crop',
      raised: 350000,
      target: 1000000,
      donors: 145,
      daysLeft: 25,
      campaignId: 'fund_elderly_grains'
    }
  ];

  for (const fund of defaultFundraisers) {
    await prisma.fundraiser.create({ data: fund });
  }

  // 5. Add causes dynamically from frontend lib causes-data.js
  const fs = require('fs');
  const path = require('path');
  let defaultCauses = [];
  try {
    const causesFilePath = path.join(__dirname, '../../frontend/src/lib/causes-data.js');
    const causesFileContent = fs.readFileSync(causesFilePath, 'utf8');
    const cjsContent = causesFileContent.replace(/export\s+const\s+causes\s*=/, 'module.exports =');
    const tempModule = { exports: {} };
    const runFunc = new Function('module', 'exports', cjsContent);
    runFunc(tempModule, tempModule.exports);
    defaultCauses = tempModule.exports;
  } catch (err) {
    console.error('Failed to parse frontend causes-data.js, falling back to basic list:', err);
    defaultCauses = [
      {
        slug: 'homeless',
        title: 'Feed a Homeless Person',
        category: 'Food',
        price: 30,
        unit: 'Person',
        description: 'Provide a hot, freshly prepared nutritious meal to homeless individuals living on the streets.',
        whatIsGiven: 'A nutritious meal with rice, vegetables, lentils, and clean drinking water.',
        sliderImages: ['/FD1.jpg'],
        gridImages: ['/FD1.jpg']
      }
    ];
  }

  for (const cause of defaultCauses) {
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

  // 6. Add default test user
  await prisma.user.create({
    data: {
      name: 'Saravanan P',
      email: 'saravanan@example.com',
      password: 'password123', // plain text for simple checkout mockup testing
      phone: '9876543210'
    }
  });

  // 7. Clear new tables and add diverse mock donations
  await prisma.donation.deleteMany();
  await prisma.beneficiaryAnalytics.deleteMany();
  await prisma.financialDashboard.deleteMany();
  await prisma.trafficAnalytics.deleteMany();
  await prisma.volunteerDashboard.deleteMany();

  // Create mock donations with different sources and amounts
  const mockDonations = [
    { payment_id: 'pay_01', order_id: 'ord_01', amount: 350, campaignTitle: 'Feed a Hungry Child Today', campaignId: 'food_children_01', email: 'saravanan@example.com', donorName: 'Saravanan P', source: 'Website', date: new Date() },
    { payment_id: 'pay_02', order_id: 'ord_02', amount: 800, campaignTitle: 'Sponsor Orphanage Education', campaignId: 'edu_orphanage_02', email: 'anitha@example.com', donorName: 'Anitha R', source: 'QR Code', date: new Date(Date.now() - 3600000) },
    { payment_id: 'pay_03', order_id: 'ord_03', amount: 2500, campaignTitle: 'Medical Aid for Elders', campaignId: 'med_elders_03', email: 'vijay@example.com', donorName: 'Vijay K', source: 'UPI', date: new Date(Date.now() - 86400000) },
    { payment_id: 'pay_04', order_id: 'ord_04', amount: 6000, campaignTitle: 'Feed a Hungry Child Today', campaignId: 'food_children_01', email: 'deepa@example.com', donorName: 'Deepa M', source: 'Razorpay', date: new Date(Date.now() - 86400000 * 2) },
    { payment_id: 'pay_05', order_id: 'ord_05', amount: 12000, campaignTitle: 'Environment Support', campaignId: 'env_support_04', email: 'rahul@example.com', donorName: 'Rahul S', source: 'PayPal', date: new Date(Date.now() - 86400000 * 3) },
    { payment_id: 'pay_06', order_id: 'ord_06', amount: 15000, campaignTitle: 'Sponsor Orphanage Education', campaignId: 'edu_orphanage_02', email: 'corporation@example.com', donorName: 'CSR Trust Corp', source: 'Offline Entry', date: new Date(Date.now() - 86400000 * 4) },
    { payment_id: 'pay_07', order_id: 'ord_07', amount: 150, campaignTitle: 'Feed a Hungry Child Today', campaignId: 'food_children_01', email: 'karthik@example.com', donorName: 'Karthik N', source: 'UPI', date: new Date() },
    { payment_id: 'pay_08', order_id: 'ord_08', amount: 750, campaignTitle: 'Medical Aid for Elders', campaignId: 'med_elders_03', email: 'priya@example.com', donorName: 'Priya A', source: 'QR Code', date: new Date() },
    { payment_id: 'pay_09', order_id: 'ord_09', amount: 3500, campaignTitle: 'Sponsor Orphanage Education', campaignId: 'edu_orphanage_02', email: 'ramesh@example.com', donorName: 'Ramesh B', source: 'Website', date: new Date(Date.now() - 86400000 * 12) }
  ];

  for (const don of mockDonations) {
    await prisma.donation.create({ data: don });
  }

  // Create default Beneficiary metrics
  await prisma.beneficiaryAnalytics.create({
    data: {
      projectsSupported: 24,
      beneficiariesHelped: 18500,
      familiesSupported: 4200,
      childrenEducated: 620,
      patientsTreated: 950,
      mealsServed: 35000,
      treesPlanted: 2400,
      animalsRescued: 560,
      scholarshipsGiven: 280,
      womenEmpowered: 410
    }
  });

  // Create default Financial metrics
  await prisma.financialDashboard.create({
    data: {
      fundsCollected: 512000,
      platformFee: 0,
      gatewayCharges: 10240,
      refunds: 2000,
      pendingSettlements: 15400,
      completedSettlements: 484360,
      withdrawals: 420000,
      netAmount: 64360,
      taxReceipts: 412,
      receipts80G: 280,
      receiptsCSR: 18
    }
  });

  // Create default Traffic metrics (fresh start for real data tracking)
  await prisma.trafficAnalytics.create({
    data: {
      visitorsToday: 0,
      uniqueVisitors: 0,
      returningVisitors: 0,
      bounceRate: 0.0,
      sessionDuration: 0.0,
      organic: 0,
      googleAds: 0,
      facebook: 0,
      instagram: 0,
      whatsapp: 0,
      linkedin: 0,
      direct: 0,
      email: 0
    }
  });

  // Create default Volunteer metrics
  await prisma.volunteerDashboard.create({
    data: {
      activeVolunteers: 245,
      newVolunteers: 32,
      volunteerHours: 2150.0,
      eventsCompleted: 18,
      tasksPending: 11,
      volunteerRating: 4.9
    }
  });

  // 5.5 Seed default blogs dynamically from frontend lib blogs.js
  await prisma.blogPost.deleteMany();
  let defaultBlogs = [];
  try {
    const blogsFilePath = path.join(__dirname, '../../frontend/src/lib/blogs.js');
    const blogsFileContent = fs.readFileSync(blogsFilePath, 'utf8');
    const cjsContent = blogsFileContent.replace(/export\s+const\s+blogs\s*=/, 'module.exports =');
    const tempModule = { exports: {} };
    const runFunc = new Function('module', 'exports', cjsContent);
    runFunc(tempModule, tempModule.exports);
    defaultBlogs = tempModule.exports;
  } catch (err) {
    console.error('Failed to parse frontend blogs.js, falling back to basic list:', err);
    defaultBlogs = [
      {
        slug: 'fight-starvation-feed-the-hungry',
        title: 'Fight starvation with Mission: Feed the Hungry',
        date: '7 June 2024',
        author: 'Team Agathiya',
        image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Over 1.4 million children in India sleep hungry every night.',
        campaignId: 'food_children_01',
        campaignTitle: 'Feed a Hungry Child Today',
        content: '<p>Starvation and malnutrition remain some of the most critical challenges...</p>'
      }
    ];
  }

  for (const post of defaultBlogs) {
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

  // 5.6 Seed default FAQs
  await prisma.fAQ.deleteMany();
  const defaultFaqs = [
    {
      question: 'Is my donation tax-deductible?',
      answer: 'Yes, most donations are eligible for a 50% tax exemption under Section 80G of the Income Tax Act. A receipt with an 80G validation hash will be sent directly to your registered email address.'
    },
    {
      question: 'How does Razorpay checkout function on this site?',
      answer: 'When you click "Donate Now", we send your details to our server api to initiate a secure transaction ID with Razorpay. The Checkout SDK then opens their overlay widget where you can pay via UPI, Card, NetBanking, or Wallet.'
    },
    {
      question: 'How is payment signature verified?',
      answer: 'To prevent tampering, Razorpay returns a unique payment hash signature. Our server uses your private key to run an HMAC SHA256 hashing check on that transaction, ensuring it is authentic before marking it successful.'
    },
    {
      question: 'Are there any platform fees?',
      answer: 'We charge a 0% platform fee. 100% of your donation (excluding minor standard PG gateway charges) goes directly towards the targeted cause.'
    }
  ];

  for (const faq of defaultFaqs) {
    await prisma.fAQ.create({
      data: {
        question: faq.question,
        answer: faq.answer
      }
    });
  }

  // 5.7 Seed default partners
  await prisma.partner.deleteMany();
  const defaultPartners = [
    { name: 'GiveIndia', image: 'https://placehold.co/150x80?text=GiveIndia' },
    { name: 'Goonj', image: 'https://placehold.co/150x80?text=Goonj' },
    { name: 'Akshaya Patra', image: 'https://placehold.co/150x80?text=AkshayaPatra' },
    { name: 'HelpAge India', image: 'https://placehold.co/150x80?text=HelpAgeIndia' },
    { name: 'Cry Org', image: 'https://placehold.co/150x80?text=CryOrg' }
  ];

  for (const partner of defaultPartners) {
    await prisma.partner.create({
      data: {
        name: partner.name,
        image: partner.image
      }
    });
  }

  console.log('Database successfully seeded with PostgreSQL analytics dashboards data!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
