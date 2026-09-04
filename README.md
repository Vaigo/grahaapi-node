# GrahaAPI Node.js SDK — Vedic Astrology API

Zero-dependency Node.js client for [GrahaAPI](https://grahaapi.com) — a Hindi-first **Vedic astrology API** with **237 REST endpoints** across 23 modules: Kundli (birth chart), Panchang, Vimshottari Dasha, Kundli Milan (matching), Muhurta, Transits, Numerology, Tarot, KP, Lal Kitab, Ashtakavarga and more.

- 🆓 **Free unlimited test mode** — `sk-test-` keys need no signup card and return the exact production response structure
- 🇮🇳 **Hindi + English** in every response, Lahiri ayanamsa (Indian government standard)
- ⏱ **Honest accuracy** — missing birth time returns a sunrise chart with an explicit accuracy flag, never silent guesses
- 💰 Simple INR pricing, 1 call = 1 call on every endpoint ([pricing](https://grahaapi.com/pricing))
- 🔭 Built by [Astro Shivanii](https://astroshivanii.com) — the practicing Vedic astrologer behind GrahaAPI; her consumer tools run on this same API

## Install

```bash
npm install grahaapi
# or just copy index.js — it is a single zero-dependency ESM file (Node 18+)
```

## Quick start

```js
import GrahaAPI from "grahaapi";

// Test keys are free and unlimited — structure identical to production.
// Get a real key at https://grahaapi.com/signup (Free plan: 1,000 calls/mo)
const graha = new GrahaAPI("sk-test-hello");

// Full kundli (birth chart)
const kundli = await graha.kundli({
  dob: "1990-06-15", tob: "10:30",
  lat: 28.6139, lon: 77.209, tz: 5.5,
});
console.log(kundli.ascendant, kundli.yogas);

// Today's panchang for Delhi
const panchang = await graha.panchang({ date: "2026-08-30", lat: 28.6139, lon: 77.209, tz: 5.5 });
console.log(panchang.tithi.name_hi, panchang.nakshatra.name);

// Rahu Kaal
const rk = await graha.rahuKaal({ date: "2026-08-30", lat: 19.076, lon: 72.8777, tz: 5.5 });
console.log(`Rahu Kaal in Mumbai: ${rk.rahu_kaal.start}–${rk.rahu_kaal.end}`);

// Kundli Milan (36-guna ashtakoot matching)
const milan = await graha.milan(
  { dob: "1990-06-15", tob: "10:30", lat: 28.6139, lon: 77.209, tz: 5.5 },
  { dob: "1992-11-22", tob: "08:20", lat: 26.85, lon: 80.95, tz: 5.5 },
);
console.log(`${milan.total}/${milan.max} — ${milan.verdict}`);

// Any of the 237 endpoints directly:
const varshphal = await graha.request("/v1/varshphal/chart", {
  dob: "1990-06-15", tob: "10:30", lat: 28.6139, lon: 77.209, tz: 5.5, year: 2026,
});
```

## Modules (23)

Kundli · Panchang · Dasha · Milan · Batch Milan · Transits · Varshphal · Numerology · Tarot · Nakshatra · Remedies · Muhurta · Lal Kitab · KP · Prashna · Ashtakavarga · Shadbala · Bhrigu Nadi · Raj Yoga · Rashifal · Rectification · Astro Shivanii AI · Palmistry

Full interactive documentation for every endpoint: **[grahaapi.com/docs](https://grahaapi.com/docs)** · Plain-language explainers: [grahaapi.com/wiki](https://grahaapi.com/wiki)

## Error handling

```js
import GrahaAPI, { GrahaAPIError } from "grahaapi";

try {
  await graha.kundli({ dob: "not-a-date" });
} catch (e) {
  if (e instanceof GrahaAPIError) {
    console.error(e.status, e.code, e.message); // bilingual message, English first
  }
}
```

## Why GrahaAPI?

| | GrahaAPI |
|---|---|
| Test mode | Free, unlimited, response structure guaranteed identical to production |
| Language | Hindi + English strings in every response |
| Missing birth time | Sunrise chart + honest `accuracy` flag (not a silent guess) |
| Pricing | INR, flat per-call — no credit system, paid plans throttled but never blocked |
| Support | Human email support, 24h reply |

## License

MIT — © [Astro Shivanii](https://astroshivanii.com) / [GrahaAPI](https://grahaapi.com)
