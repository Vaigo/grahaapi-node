/**
 * GrahaAPI — Vedic Astrology API client for Node.js (zero dependencies).
 * https://grahaapi.com · Docs: https://grahaapi.com/docs
 *
 * const graha = new GrahaAPI("sk-test-anything"); // test keys: free, unlimited
 * const kundli = await graha.kundli({ dob: "1990-06-15", tob: "10:30", lat: 28.6139, lon: 77.209, tz: 5.5 });
 */

const BASE_URL = "https://api.grahaapi.com";

export class GrahaAPIError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "GrahaAPIError";
    this.status = status;
    this.code = code;
  }
}

export class GrahaAPI {
  /**
   * @param {string} apiKey  sk-test-… (free, unlimited, sample-chart replay) or sk-prod-…
   * @param {{baseUrl?: string}} [options]
   */
  constructor(apiKey, options = {}) {
    if (!apiKey) throw new Error("GrahaAPI: apiKey is required — get one free at https://grahaapi.com/signup");
    this.apiKey = apiKey;
    this.baseUrl = options.baseUrl ?? BASE_URL;
  }

  /**
   * Call any of the 237 endpoints directly.
   * @param {string} path   e.g. "/v1/kundli/full"
   * @param {object} [body] JSON request body
   */
  async request(path, body = undefined, method = body === undefined ? "GET" : "POST") {
    const res = await fetch(this.baseUrl + path, {
      method,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        ...(body !== undefined && { "Content-Type": "application/json" }),
      },
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) {
      const err = json.error ?? json.detail ?? {};
      throw new GrahaAPIError(res.status, err.code ?? "ERROR", err.message ?? `HTTP ${res.status}`);
    }
    return json.data ?? json;
  }

  // ── Convenience methods for the most-used endpoints ────────────────────────
  // birth = { dob: "YYYY-MM-DD", tob: "HH:MM", lat, lon, tz } (tob optional —
  // missing birth time returns a sunrise chart with an honest accuracy flag)

  /** Full birth chart: ascendant, houses, planets, yogas, current dasha. */
  kundli(birth) {
    return this.request("/v1/kundli/full", birth);
  }

  /** Today's (or any date's) panchang: tithi, nakshatra, yoga, karana, vara. */
  panchang({ date, lat, lon, tz }) {
    return this.request("/v1/panchang/full", { dob: date, tob: "12:00", lat, lon, tz });
  }

  /** Rahu Kaal, Gulika Kaal and Yamaganda for a date + place. */
  rahuKaal({ date, lat, lon, tz }) {
    return this.request("/v1/panchang/rahu-kaal", { dob: date, tob: "12:00", lat, lon, tz });
  }

  /** Ashtakoot (36-guna) kundli matching between two charts. */
  milan(person1, person2) {
    return this.request("/v1/milan/ashtakoot", { person1, person2 });
  }

  /** Vimshottari dasha periods for a birth chart. */
  dasha(birth) {
    return this.request("/v1/dasha/vimshottari", birth);
  }

  /** Auspicious dates for a purpose within a ≤60-day range. */
  muhurta({ from_date, to_date, purpose, lat, lon, tz, birth }) {
    return this.request("/v1/muhurta/find", { from_date, to_date, purpose, lat, lon, tz, birth });
  }
}

export default GrahaAPI;
