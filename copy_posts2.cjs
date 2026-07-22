const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

// I will just use String.indexOf and substring.
let esStart = data.indexOf('es: [');
let enStart = data.indexOf('en: [');

// I can just parse the file via evaluating it if I transform it slightly.
let moduleStr = data.replace('export const posts = ', 'module.exports = ');
fs.writeFileSync('temp_module.cjs', moduleStr, 'utf8');

const posts = require('./temp_module.cjs');
// copy from es to en if it matches the slugs
const slugsToCopy = ['samsung-app-tv', 'screen-mirroring-samsung-tv', 'tv-remote-control-samsung'];

let addedCount = 0;
for (let slug of slugsToCopy) {
  let post = posts.es.find(p => p.slug === slug);
  if (post) {
    if (!posts.en.some(p => p.slug === slug)) {
      posts.en.push(post);
      addedCount++;
    }
  }
}

console.log('Added ' + addedCount + ' posts to en');

let newFileStr = 'export const posts = ' + JSON.stringify(posts, null, 2) + ';';
fs.writeFileSync('src/data/blog-posts.ts', newFileStr, 'utf8');

