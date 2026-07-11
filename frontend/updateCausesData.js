const fs = require('fs');
const path = require('path');

const causesFile = path.join(__dirname, 'src', 'lib', 'causes-data.js');
let content = fs.readFileSync(causesFile, 'utf8');

const causesDir = path.join(__dirname, 'public', 'cause');
const causeFiles = fs.readdirSync(causesDir);

const causeMap = {};
for (const file of causeFiles) {
  const ext = path.extname(file);
  const title = path.basename(file, ext);
  causeMap[title] = file;
}

// Manually add mappings for ones that didn't match perfectly
causeMap['Fight Thirst: Share Water'] = 'Share Water.jpg';
causeMap['Empower Dreams Through Livelihood'] = 'Empower Dreams Through.jpg';

// Regex to replace sliderImages and gridImages
// It's a bit tricky to replace across multiple lines, so let's evaluate it, modify the object, and write it back.
try {
  // Convert module format temporarily to load it
  const cjsContent = content.replace(/export\s+const\s+causes\s*=/, 'module.exports =');
  const tempModule = { exports: {} };
  const runFunc = new Function('module', 'exports', cjsContent);
  runFunc(tempModule, tempModule.exports);
  const causes = tempModule.exports;

  // Modify the objects
  for (let cause of causes) {
    let filename = causeMap[cause.title];
    if (filename) {
      cause.sliderImages = [`/cause/${filename}`];
      cause.gridImages = [`/cause/${filename}`];
    } else {
      console.warn('No image mapping found for', cause.title);
    }
  }

  // Write it back
  const newContent = `export const causes = ${JSON.stringify(causes, null, 2)};\n`;
  fs.writeFileSync(causesFile, newContent, 'utf8');
  console.log('Successfully updated causes-data.js');

} catch (err) {
  console.error('Error parsing or writing causes-data.js', err);
}
