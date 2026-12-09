const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'node-lab', 'data.json');

console.log('--- readFileSync ---');
console.log('1. before');
const text = fs.readFileSync(FILE, 'utf8');
console.log(`2. got ${text.length} characters`);
console.log('3. after');

console.log('--- readFile ---');
console.log('1. before');
fs.readFile(FILE, 'utf8', (err, contents) => {
  if (err) return console.error('Could not read:', err.message);
  console.log(`3. callback: got ${contents.length} characters`);
});
console.log('2. after (printed before the file arrives)');

try {
  fs.readFileSync('missing.json', 'utf8');
} catch (err) {
  console.log('readFileSync threw:', err.code);
}

fs.readFile('missing.json', 'utf8', (err) => {
  console.log('readFile callback got err:', err.code);
});
