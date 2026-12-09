const fs = require('fs');
const path = require('path');

function formatSize(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return `${i === 0 ? bytes : bytes.toFixed(1)} ${units[i]}`;
}

const dir = process.cwd();
try {
  const files = fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isFile());
  console.log(`Files in ${path.basename(dir)}/\n`);
  if (!files.length) {
    console.log('No files here, only folders.');
  } else {
    const width = Math.max(...files.map((file) => file.name.length));
    let total = 0;
    for (const file of files) {
      const { size } = fs.statSync(path.join(dir, file.name));
      total += size;
      console.log(`${file.name.padEnd(width)}  ${formatSize(size).padStart(9)}`);
    }
    console.log(`\n${files.length} files, ${formatSize(total)} in total`);
  }
} catch (err) {
  console.error(`Could not read ${dir}: ${err.message}`);
  process.exitCode = 1;
}
