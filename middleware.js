import { rewrite } from '@vercel/functions';
import { currencyForCountry, currencyFromQuery } from './src/data/pricing.js';

/**
 * Serve the HTML variant for the visitor's currency, so prices are right
 * on first paint. Variants are written by scripts/prerender.js to
 * dist/geo/<currency>/. Each has its own URL, so the CDN can never hand a
 * cached USD page to a visitor in Pakistan.
 */
export const config = {
  matcher: [
    '/',
    '/work',
    '/services',
    '/services/video-editing',
    '/services/social-media-management',
    '/services/web-design',
    '/how-it-works',
    '/why-prismbee',
    '/packages',
    '/contact'
  ]
};

export default function middleware(request) {
  const url = new URL(request.url);
  const currency =
    currencyFromQuery(url.searchParams) ||
    currencyForCountry(request.headers.get('x-vercel-ip-country'));

  // Unknown country: serve the default page, which falls back client-side.
  if (!currency) return undefined;

  const page = url.pathname.replace(/\/+$/, '');
  return rewrite(new URL(`/geo/${currency.toLowerCase()}${page}/index.html`, url));
}
