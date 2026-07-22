const fs = require('fs');
let content = fs.readFileSync('src/i18n/ui.ts', 'utf8');

// Insert blog strings for ES
content = content.replace("'nav.faq': 'FAQ',", "'nav.faq': 'FAQ',\n    'nav.blog': 'Blog',");
content = content.replace("'seo.title': 'TV Remote Control Universal | El Mejor Control para tu TV',", "'blog.title': 'Blog - TV Remote Control Universal',\n    'blog.description': 'Noticias, guías y consejos sobre controles remotos universales.',\n    'blog.readMore': 'Leer más',\n    'seo.title': 'TV Remote Control Universal | El Mejor Control para tu TV',");

// Insert blog strings for EN
content = content.replace("'nav.faq': 'FAQ',", "'nav.faq': 'FAQ',\n    'nav.blog': 'Blog',");
content = content.replace("'seo.title': 'TV Remote Control Universal | The Best TV Remote',", "'blog.title': 'Blog - TV Remote Control Universal',\n    'blog.description': 'News, guides and tips about universal remote controls.',\n    'blog.readMore': 'Read more',\n    'seo.title': 'TV Remote Control Universal | The Best TV Remote',");

fs.writeFileSync('src/i18n/ui.ts', content);
