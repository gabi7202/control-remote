const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

data = "import { getImageUrl, type ImageId } from './images';\n\n" + data;

const imageMap = {
  'samsung-app-tv': 'samsung-app-tv-hero',
  'screen-mirroring-samsung-tv': 'screen-mirroring-hero',
  'tv-remote-control-samsung': 'samsung-remote-hero',
  'como-programar-control-remoto-universal-sin-codigos': 'universal-remote-program-hero',
  'mejores-controles-remotos-universales': 'best-remotes-hero',
  'how-to-program-universal-remote-without-codes': 'universal-remote-program-hero',
  'best-universal-remote-controls': 'best-remotes-hero'
};

data = data.replace(/image: 'https:\/\/images\.unsplash\.com[^']+',/g, (match, offset, fullText) => {
  // We need to figure out which post this is for.
  // The easiest way is to let Astro resolve it, or use the imageMap manually in node.
  return match;
});

// Since the file has "export const posts = ...", we can parse it by writing a temporary CJS.
let moduleStr = data.replace("import { getImageUrl, type ImageId } from './images';\n\n", "");
moduleStr = moduleStr.replace('export const posts = ', 'module.exports = ');
fs.writeFileSync('temp_module_images.cjs', moduleStr, 'utf8');

const posts = require('./temp_module_images.cjs');

posts.es.forEach(post => {
  if (imageMap[post.slug]) {
    post.image = `getImageUrl('${imageMap[post.slug]}')`;
  }
});

posts.en.forEach(post => {
  if (imageMap[post.slug]) {
    post.image = `getImageUrl('${imageMap[post.slug]}')`;
  }
});

// Stringify but remove quotes around getImageUrl
let newFileStr = "import { getImageUrl } from './images';\n\nexport const posts = " + JSON.stringify(posts, null, 2) + ";";
newFileStr = newFileStr.replace(/"getImageUrl\('([^']+)'\)"/g, "getImageUrl('$1')");

// Also add a validation block at the bottom
newFileStr += `

// Validation rule: ensure no images are duplicated across posts in the same language
function validateUniqueImages() {
  const checkUnique = (langPosts, lang) => {
    const seenImages = new Set();
    for (const post of langPosts) {
      if (seenImages.has(post.image)) {
        console.warn(\`Duplicate image found in \${lang} posts for image URL: \${post.image}\`);
      }
      seenImages.add(post.image);
    }
  };
  checkUnique(posts.es, 'es');
  checkUnique(posts.en, 'en');
}
validateUniqueImages();
`;

fs.writeFileSync('src/data/blog-posts.ts', newFileStr, 'utf8');
