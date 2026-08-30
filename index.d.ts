export interface Birth {
  dob: string; // YYYY-MM-DD
  tob?: string; // HH:MM — optional; missing time returns a sunrise chart with an accuracy flag
  lat: number;
  lon: number;
  tz: number; // UTC offset, IST = 5.5
  name?: string;
  gender?: "male" | "female" | "other";
}

export interface DatePlace {
  date: string; // YYYY-MM-DD
  lat: number;
  lon: number;
  tz: number;
}

export class GrahaAPIError extends Error {
  status: number;
  code: string;
}

export default class GrahaAPI {
  constructor(apiKey: string, options?: { baseUrl?: string });
  /** Call any of the 237 endpoints directly. */
  request<T = any>(path: string, body?: object, method?: string): Promise<T>;
  kundli<T = any>(birth: Birth): Promise<T>;
  panchang<T = any>(q: DatePlace): Promise<T>;
  rahuKaal<T = any>(q: DatePlace): Promise<T>;
  milan<T = any>(person1: Birth, person2: Birth): Promise<T>;
  dasha<T = any>(birth: Birth): Promise<T>;
  muhurta<T = any>(q: {
    from_date: string;
    to_date: string;
    purpose: string;
    lat: number;
    lon: number;
    tz: number;
    birth?: Birth;
  }): Promise<T>;
}
export { GrahaAPI };
