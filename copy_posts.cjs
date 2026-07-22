const fs = require('fs');
let data = fs.readFileSync('src/data/blog-posts.ts', 'utf8');

const regex = /{[\s\S]*?slug:\s*'(samsung-app-tv|screen-mirroring-samsung-tv|tv-remote-control-samsung)'[\s\S]*?},/g;
let matches = [];
let match;
while ((match = regex.exec(data)) !== null) {
  matches.push(match[0]);
}

if (matches.length === 3) {
  const enArrayMatch = data.match(/en:\s*\[/);
  if (enArrayMatch) {
    const insertPos = enArrayMatch.index + enArrayMatch[0].length;
    data = data.slice(0, insertPos) + '\n' + matches.join('\n') + data.slice(insertPos);
    fs.writeFileSync('src/data/blog-posts.ts', data, 'utf8');
    console.log('Successfully copied posts to en array');
  }
} else {
  console.log('Could not find all 3 posts. Found: ' + matches.length);
}
