const fs = require('fs');
let data = fs.readFileSync('src/components/Navbar.tsx', 'utf8');

// We need to move navItems inside the Navbar component or make it a function that takes `lang`
// Let's make it a function getNavItems(lang)

data = data.replace('const navItems = [', 'const getNavItems = (lang: string) => [');

// Fix URLs inside getNavItems to use lang prefix
data = data.replace(/href: '\/blog\//g, "href: lang === 'es' ? '/es/blog/' : '/blog/' + '"); // wait, this regex is hard to get right.

