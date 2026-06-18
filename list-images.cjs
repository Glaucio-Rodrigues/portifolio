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
        if (!fullPath.includes('.d.ts') && !fullPath.includes('.tsx') && !fullPath.includes('.css') && !fullPath.includes('.json')) {
            files.push(fullPath);
        }
      }
    }
  } catch(e) {}
  return files;
}

const all = walk('.');
console.log(all.join('\n'));
