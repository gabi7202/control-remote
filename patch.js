const fs = require('fs');

function removeSEOCluster(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/import SEOCluster from '.*?SEOCluster\.tsx';\n/g, '');
  content = content.replace(/<SEOCluster lang=\{lang\} \/>\n/g, '');
  fs.writeFileSync(file, content);
}

removeSEOCluster('src/pages/index.astro');
removeSEOCluster('src/pages/es/index.astro');
