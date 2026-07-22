const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

// The file has a syntax error.
// Let's just fix it manually. We have `en: [{  es: [` around line 255.
// I will just download the original file or rewrite it.
