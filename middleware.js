// Prismbee v3 static site: geo-currency prerender middleware disabled.
// The v3 pages are static HTML at the repo root; rewriting to /geo/<currency>/
// variants (which no longer exist) would 404 every main page.
export const config = { matcher: [] };
export default function middleware() { return undefined; }
