// Merges car-fleet-7brands.json + car-fleet-toyota-honda.json into car-fleet-all-makers.json,
// grouped and ordered by maker per the fixed brand order below.
const fs = require('fs');
const path = require('path');

const MAKER_ORDER = ['レクサス', 'トヨタ', 'ホンダ', '日産', 'スズキ', 'ダイハツ', 'マツダ', 'スバル', '三菱'];

const sevenBrands = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'car-fleet-7brands.json'), 'utf8'));
const toyotaHonda = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'car-fleet-toyota-honda.json'), 'utf8'));

const all = [...sevenBrands, ...toyotaHonda];

const byMaker = {};
all.forEach(e => {
  if (!byMaker[e.maker]) byMaker[e.maker] = [];
  byMaker[e.maker].push(e);
});

const missingMakers = Object.keys(byMaker).filter(m => !MAKER_ORDER.includes(m));
if (missingMakers.length) {
  console.error('Makers not in MAKER_ORDER:', missingMakers);
  process.exit(1);
}

const out = [];
MAKER_ORDER.forEach(m => {
  if (byMaker[m]) out.push(...byMaker[m]);
});

fs.writeFileSync(
  path.join(__dirname, '..', 'car-fleet-all-makers.json'),
  JSON.stringify(out, null, 2) + '\n'
);
console.log('Merged', out.length, 'entries into car-fleet-all-makers.json');
Object.keys(byMaker).forEach(m => console.log(' ', m, byMaker[m].length));
