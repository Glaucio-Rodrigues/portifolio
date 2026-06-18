const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  try {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      if (item === 'node_modules' || item === '.git') continue;
      const fullPath = path.join(dir, item);
      if (fs.statSync(fullPath).isDirectory()) {
        files = files.concat(walk(fullPath));
      } else {
        files.push(fullPath);
      }
    }
  } catch(e) {}
  return files;
}

const all = walk('.');
console.log(all.filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg')).join('\n'));
