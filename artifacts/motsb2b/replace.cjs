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

  // Text color
  content = content.replace(/text-navy\/60/g, 'text-white/60');
  content = content.replace(/text-navy\/80/g, 'text-white/80');
  content = content.replace(/text-navy/g, 'text-white');
  content = content.replace(/hover:text-navy/g, 'hover:text-primary');
  content = content.replace(/group-hover:text-navy/g, 'group-hover:text-primary');
  content = content.replace(/text-dark-text\/80/g, 'text-white/60');

  // Background
  content = content.replace(/bg-white\/95/g, 'bg-card/95');
  content = content.replace(/bg-white\/90/g, 'bg-card/90');
  content = content.replace(/bg-white\/80/g, 'bg-card/80');
  content = content.replace(/bg-white\/10/g, 'bg-card/10');
  content = content.replace(/bg-white\/20/g, 'bg-card/20');
  content = content.replace(/bg-white/g, 'bg-card');
  content = content.replace(/bg-gray-50\/50/g, 'bg-dark-surface/50');
  content = content.replace(/bg-gray-50/g, 'bg-dark-surface');
  content = content.replace(/bg-gray-100/g, 'bg-dark-surface');
  content = content.replace(/hover:bg-gray-50/g, 'hover:bg-dark-surface/50');
  content = content.replace(/bg-teal-50/g, 'bg-primary/10');
  content = content.replace(/text-teal-600/g, 'text-primary');

  // Shadows
  content = content.replace(/shadow-sm/g, 'shadow-[0_1px_0_rgba(255,255,255,0.05)]');
  content = content.replace(/shadow-md/g, 'shadow-[0_4px_24px_rgba(0,0,0,0.4)]');
  content = content.replace(/shadow-lg/g, 'shadow-[0_8px_32px_rgba(0,0,0,0.5)]');

  // Borders
  content = content.replace(/border-border\/50/g, 'border-border');
  content = content.replace(/border-border\/60/g, 'border-border');

  fs.writeFileSync(filepath, content, 'utf8');
}

console.log('Done basic replacements.');
