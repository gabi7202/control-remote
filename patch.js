const fs = require('fs');
let content = fs.readFileSync('src/layouts/Layout.astro', 'utf8');
const headEnd = '</head>';
const gtag = `    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-5EBJX843CX" is:inline></script>
    <script is:inline>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-5EBJX843CX');
    </script>
`;
content = content.replace(headEnd, gtag + '  ' + headEnd);
fs.writeFileSync('src/layouts/Layout.astro', content);
