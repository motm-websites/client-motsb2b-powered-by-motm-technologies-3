const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const dirFile = path.join(dir, file);
    const dirent = fs.statSync(dirFile);
    if (dirent.isDirectory()) {
      filelist = walkSync(dirFile, filelist);
    } else {
      if (dirFile.endsWith('.tsx') || dirFile.endsWith('.ts')) {
        if (dirFile.includes('pages') || dirFile.includes('components')) {
          filelist.push(dirFile);
        }
      }
    }
  }
  return filelist;
};

const filesToProcess = walkSync('src');

for (const filepath of filesToProcess) {
  let content = fs.readFileSync(filepath, 'utf8');

  content = content.replace(/from-white/g, 'from-card');
  content = content.replace(/via-white/g, 'via-card');
  content = content.replace(/to-white/g, 'to-card');
  
  content = content.replace(/text-navy/g, 'text-white');
  
  // also fix from-card/95 etc
  
  fs.writeFileSync(filepath, content, 'utf8');
}

console.log('Done second replacements.');
