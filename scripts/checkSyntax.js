const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    return entry.isDirectory() ? files(target) : target.endsWith('.js') ? [target] : [];
  });
}

for (const file of [...files(path.join(__dirname, '..', 'src')), ...files(__dirname)]) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}
console.log('Syntax check passed.');
