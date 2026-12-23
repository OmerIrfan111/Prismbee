import fs from 'fs';

const checks = [
  { name: 'Sitemap in public', path: 'public/sitemap.xml' },
  { name: 'Sitemap in dist', path: 'dist/sitemap.xml' },
  { name: 'Robots in public', path: 'public/robots.txt' },
  { name: 'Robots in dist', path: 'dist/robots.txt' },
  { name: 'Home dist HTML', path: 'dist/index.html' },
  { name: 'Work dist HTML', path: 'dist/work/index.html' },
  { name: 'Services dist HTML', path: 'dist/services/index.html' },
  { name: 'Video Editing dist HTML', path: 'dist/services/video-editing/index.html' },
  { name: 'Social Media Management dist HTML', path: 'dist/services/social-media-management/index.html' },
  { name: 'Web Design dist HTML', path: 'dist/services/web-design/index.html' },
  { name: 'llms.txt in public', path: 'public/llms.txt' },
  { name: 'llms.txt in dist', path: 'dist/llms.txt' },
  { name: 'How It Works dist HTML', path: 'dist/how-it-works/index.html' },
  { name: 'Why Prismbee dist HTML', path: 'dist/why-prismbee/index.html' },
  { name: 'Packages dist HTML', path: 'dist/packages/index.html' },
  { name: 'Contact dist HTML', path: 'dist/contact/index.html' }
];

let failed = false;

for (const c of checks) {
  if (fs.existsSync(c.path)) {
    const content = fs.readFileSync(c.path, 'utf8');
    const titleMatch = content.match(/<title>(.*?)<\/title>/);
    const descMatch = content.match(/<meta\s+name="description"\s+content="(.*?)"/);
    const canonMatch = content.match(/<link\s+rel="canonical"\s+href="(.*?)"/);
    const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    console.log(`✅ ${c.name} (${fs.statSync(c.path).size} bytes)`);
    if (titleMatch) console.log(`   Title (${titleMatch[1].length} chars): ${titleMatch[1]}`);
    if (descMatch) console.log(`   Desc (${descMatch[1].length} chars): ${descMatch[1]}`);
    if (canonMatch) console.log(`   Canonical: ${canonMatch[1]}`);
    if (h1Match) console.log(`   H1: ${h1Match[1].replace(/\s+/g, ' ').trim()}`);
  } else {
    console.error(`❌ Missing: ${c.path}`);
    failed = true;
  }
}

// Every currency variant must exist, carry its marker and show only its own prices
const symbols = { usd: '$490', gbp: '£385', eur: '€460', pkr: 'Rs 15,000' };
for (const [currency, price] of Object.entries(symbols)) {
  for (const page of ['', 'packages/', 'services/video-editing/', 'services/social-media-management/', 'services/web-design/']) {
    const file = `dist/geo/${currency}/${page}index.html`;
    const html = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const others = Object.values(symbols).filter((other) => other !== price);
    const ok =
      html.includes(`data-currency="${currency.toUpperCase()}"`) &&
      html.includes(price) &&
      !html.includes('{{') &&
      !others.some((other) => html.includes(other));
    console.log(`${ok ? '✅' : '❌'} ${file}`);
    if (!ok) failed = true;
  }
}

if (failed) {
  process.exit(1);
} else {
  console.log('\n🎉 ALL SEO AUDIT CHECKS PASSED PERFECTLY!');
}
