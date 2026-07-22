const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

// The slugs we want to copy from es to en
const slugs = [
  'samsung-app-tv',
  'screen-mirroring-samsung-tv',
  'tv-remote-control-samsung'
];

// parse the data by evaluating it... wait, it's a TS file with `export const posts = ...`.
// Better to just string manipulate it or rewrite it.
