const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.tsx', 'utf8');

const replacement = `              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="#codes">{t('footer.codes')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="https://play.google.com/store/apps/details?id=com.testitlo.universaltvremote" target="_blank" rel="noopener noreferrer">{t('footer.app')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="/sitemap-index.xml">{t('footer.sitemap')}</a></li>
              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="/rss.xml">{t('footer.rss')}</a></li>`;

content = content.replace(`              <li><a className="text-surface-variant opacity-80 hover:opacity-100 hover:text-secondary-fixed-dim transition-colors" href="#codes">{t('footer.codes')}</a></li>`, replacement);

fs.writeFileSync('src/components/Footer.tsx', content);
