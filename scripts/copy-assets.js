const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../node_modules/@ffmpeg/core/dist/esm');
const destDir = path.join(__dirname, '../public');

if (!fs.existsSync(srcDir)) {
  console.error('Source directory does not exist:', srcDir);
  process.exit(1);
}

const filesToCopy = ['ffmpeg-core.js', 'ffmpeg-core.wasm'];

filesToCopy.forEach(file => {
  const src = path.join(srcDir, file);
  const dest = path.join(destDir, file);
  
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${file} to public/`);
  } else {
    console.error(`Source file not found: ${src}`);
  }
});
