const fs = require('fs');
let content = fs.readFileSync('src/i18n/ui.ts', 'utf8');

content = content.replace("'footer.codes': 'Códigos Universales',", "'footer.codes': 'Códigos Universales',\n    'footer.sitemap': 'Mapa del sitio',\n    'footer.rss': 'RSS',\n    'footer.app': 'Descargar App',");
content = content.replace("'footer.codes': 'Universal Codes',", "'footer.codes': 'Universal Codes',\n    'footer.sitemap': 'Sitemap',\n    'footer.rss': 'RSS',\n    'footer.app': 'Download App',");

fs.writeFileSync('src/i18n/ui.ts', content);
