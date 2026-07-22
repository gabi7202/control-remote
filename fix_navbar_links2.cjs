const fs = require('fs');
let data = fs.readFileSync('src/components/Navbar.tsx', 'utf8');

data = data.replace(
  '                  {item.label}\n                </a>',
  '                  {item.label}\n                </button>'
);

fs.writeFileSync('src/components/Navbar.tsx', data, 'utf8');
