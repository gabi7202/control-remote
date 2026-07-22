const fs = require('fs');
let data = fs.readFileSync('src/components/Navbar.tsx', 'utf8');

// Replace top level anchors with buttons
data = data.replace(
  /<a className={`px-3 py-1.5 rounded-full transition-all duration-300 \${hoveredIndex === index \? 'text-secondary bg-secondary\/10' : 'text-on-surface-variant hover:text-secondary hover:bg-secondary\/10'}`} href={item.href}>/g,
  '<button className={`px-3 py-1.5 rounded-full transition-all duration-300 font-medium text-xs ${hoveredIndex === index ? \'text-secondary bg-secondary/10\' : \'text-on-surface-variant hover:text-secondary hover:bg-secondary/10\'}`} onClick={(e) => e.preventDefault()}>'
);
data = data.replace(/<\/a>\s*<\/div>\s*}\)\}/g, '</button>\n              </div>\n            ))}');

// Also for mobile view:
data = data.replace(
  /<a onClick={\(\) => setIsMenuOpen\(false\)} className="text-base font-bold text-on-surface hover:text-secondary transition-colors" href={item.href}>{item.label}<\/a>/g,
  '<span className="text-base font-bold text-on-surface">{item.label}</span>'
);

// We should also remove the "href" in the navItems
data = data.replace(/href: '#google-tv',/g, "href: `${prefix}/blog`,");
data = data.replace(/href: '#samsung-tv',/g, "href: `${prefix}/blog`,");
data = data.replace(/href: '#universal-tv',/g, "href: `${prefix}/blog`,");

fs.writeFileSync('src/components/Navbar.tsx', data, 'utf8');
