import { useSyncExternalStore } from 'react';
import { CURRENCIES, currencyForCountry, currencyFromQuery } from './pricing';

/**
 * On Vercel, middleware.js serves HTML already marked with
 * <html data-currency="...">, so the visitor's currency is known before the
 * first render. Without that mark (local dev, other hosts) we guess from
 * the timezone/language, then confirm with an ipapi.co lookup.
 *
 * Visitors detected in Pakistan are locked to PKR. Everyone else can switch
 * currency; their choice is remembered.
 */
const STORAGE_KEY = 'prismbee-currency';
const listeners = new Set();
let state;

const isCurrency = (code) => Object.hasOwn(CURRENCIES, code || '');

function savedCurrency() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isCurrency(saved) ? saved : null;
  } catch {
    return null; // storage blocked
  }
}

/** A saved choice wins over the detected currency, except in Pakistan. */
function stateFor(detected) {
  if (detected === 'PKR') return { currency: 'PKR', locked: true };
  return { currency: savedCurrency() || detected, locked: false };
}

function setState(next) {
  state = next;
  listeners.forEach((notify) => notify());
}

function guessCurrency() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const language = navigator.language || '';
  if (timeZone === 'Asia/Karachi' || /-PK$/i.test(language)) return 'PKR';
  if (/-GB$/i.test(language)) return 'GBP';
  return 'USD';
}

const forced = currencyFromQuery(new URLSearchParams(window.location.search));
const served = document.documentElement.dataset.currency;

if (forced) {
  state = { currency: forced, locked: forced === 'PKR' };
} else if (isCurrency(served)) {
  state = stateFor(served);
} else {
  state = stateFor(guessCurrency());
  fetch('https://ipapi.co/json/')
    .then((response) => response.json())
    .then((data) => {
      const detected = currencyForCountry(data.country_code);
      if (detected) setState(stateFor(detected));
    })
    .catch(() => {});
}

export function chooseCurrency(currency) {
  if (state.locked) return;
  try {
    localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // storage blocked: the choice still applies to this visit
  }
  setState({ currency, locked: false });
}

function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export const useCurrencyState = () => useSyncExternalStore(subscribe, () => state);
export const useCurrency = () => useCurrencyState().currency;
