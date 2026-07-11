const { PrismaClient } = require('../src/generated/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  console.log('Running Update Images script...');

  const causesDir = path.join(__dirname, '../../frontend/public/cause');
  const ngosDir = path.join(__dirname, '../../frontend/public/ngo logos');

  // 1. Update Causes
  if (fs.existsSync(causesDir)) {
    console.log('Processing Causes...');
    const causeFiles = fs.readdirSync(causesDir);
    for (const file of causeFiles) {
      // e.g. "Feed a Homeless Person.jpg" -> "Feed a Homeless Person"
      const ext = path.extname(file);
      const title = path.basename(file, ext);
      
      const imagePath = `/cause/${file}`;
      
      // Update in DB
      const result = await prisma.cause.updateMany({
        where: { title: title },
        data: {
          sliderImages: JSON.stringify([imagePath]),
          gridImages: JSON.stringify([imagePath])
        }
      });
      if (result.count > 0) {
        console.log(`Updated Cause: ${title} -> ${imagePath}`);
      } else {
        console.log(`No matching Cause found for: ${title}`);
      }
    }
  }

  // 2. Clear old Partners and add new NGO logos
  if (fs.existsSync(ngosDir)) {
    console.log('Processing NGO Partners...');
    // The user requested to clear old dummy NGO logos
    await prisma.partner.deleteMany();
    console.log('Cleared old NGO Partners.');

    const ngoFiles = fs.readdirSync(ngosDir);
    let partnerCount = 1;
    for (const file of ngoFiles) {
      const imagePath = `/ngo logos/${file}`;
      await prisma.partner.create({
        data: {
          name: `Partner ${partnerCount}`,
          image: imagePath
        }
      });
      console.log(`Added Partner: Partner ${partnerCount} -> ${imagePath}`);
      partnerCount++;
    }
  }

  console.log('Update Images script completed successfully.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
