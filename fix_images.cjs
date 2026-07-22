const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

// I will parse the module, replace the images, and then serialize back.
let moduleStr = data.replace('export const posts = ', 'module.exports = ');
fs.writeFileSync('temp_module_images.cjs', moduleStr, 'utf8');

const posts = require('./temp_module_images.cjs');

const images = {
  'samsung-app-tv': '1593784991095-a205069470b6',
  'screen-mirroring-samsung-tv': '1526406915894-7bcd65f60845',
  'tv-remote-control-samsung': '1593305841991-05c297ba4575',
  'como-programar-control-remoto-universal-sin-codigos': '1595935736128-db1f0a261263',
  'mejores-controles-remotos-universales': '1558089687-f282ffcbc126'
};

const enImages = {
  'samsung-app-tv': '1593784991095-a205069470b6',
  'screen-mirroring-samsung-tv': '1526406915894-7bcd65f60845',
  'tv-remote-control-samsung': '1593305841991-05c297ba4575',
  'how-to-program-universal-remote-without-codes': '1595935736128-db1f0a261263',
  'best-universal-remote-controls': '1558089687-f282ffcbc126'
};

posts.es.forEach(post => {
  if (images[post.slug]) {
    post.image = `https://images.unsplash.com/photo-${images[post.slug]}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
  }
});

posts.en.forEach(post => {
  if (enImages[post.slug]) {
    post.image = `https://images.unsplash.com/photo-${enImages[post.slug]}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
  }
});

let newFileStr = 'export const posts = ' + JSON.stringify(posts, null, 2) + ';';
fs.writeFileSync('src/data/blog-posts.ts', newFileStr, 'utf8');

console.log("Images updated successfully!");
