import { useSyncExternalStore } from 'react';
import { CURRENCIES, currencyForCountry, currencyFromQuery } from './pricing';

/**
 * On Vercel, middleware.js serves HTML already marked with
 * <html data-currency="...">, so the right currency is known before the
 * first render. Without that mark (local dev, other hosts) we guess from
 * the timezone/language, then confirm with an ipapi.co lookup.
 */
let current = 'USD';
const listeners = new Set();

function guessCurrency() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const language = navigator.language || '';
  if (timeZone === 'Asia/Karachi' || /-PK$/i.test(language)) return 'PKR';
  if (/-GB$/i.test(language)) return 'GBP';
  return 'USD';
}

const known =
  currencyFromQuery(new URLSearchParams(window.location.search)) ||
  document.documentElement.dataset.currency;

if (Object.hasOwn(CURRENCIES, known || '')) {
  current = known;
} else {
  current = guessCurrency();
  fetch('https://ipapi.co/json/')
    .then((response) => response.json())
    .then((data) => {
      const currency = currencyForCountry(data.country_code);
      if (!currency || currency === current) return;
      current = currency;
      listeners.forEach((notify) => notify());
    })
    .catch(() => {});
}

function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useCurrency() {
  return useSyncExternalStore(subscribe, () => current);
}
