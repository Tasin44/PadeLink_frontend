const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const destDir = path.join(__dirname, 'public', 'frontend_media');
const rootDir = __dirname;

// Create dest dir if not exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Move files
const exts = ['.png', '.jpg', '.svg'];
const files = fs.readdirSync(rootDir);
for (const file of files) {
  if (exts.includes(path.extname(file))) {
    fs.renameSync(path.join(rootDir, file), path.join(destDir, file));
  }
}

// Replace in JSX files
function processDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(/src="\/([^/]+\.(png|jpg|svg))"/g, 'src="/frontend_media/$1"');
      content = content.replace(/'\/([^/]+\.(png|jpg|svg))'/g, "'/frontend_media/$1'");
      fs.writeFileSync(fullPath, content);
    }
  }
}
processDir(srcDir);
console.log('Done');
