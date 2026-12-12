// Tithi at sunrise for Annavaram, computed in the browser with astronomy-engine (MIT, no key).
// This is a computed value, not an official almanac entry.
export const ANNAVARAM = { lat: 17.2833, lon: 82.3917, elevation: 100 };

const TITHI_EN = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
const TITHI_TE = ['పాడ్యమి', 'విదియ', 'తదియ', 'చవితి', 'పంచమి', 'షష్ఠి', 'సప్తమి', 'అష్టమి', 'నవమి', 'దశమి', 'ఏకాదశి', 'ద్వాదశి', 'త్రయోదశి', 'చతుర్దశి'];

export interface TodayPanchang {
  ymd: string;
  tithiNumber: number; // 1..30
  paksha: { en: string; te: string; hi?: string };
  tithi: { en: string; te: string; hi?: string };
  moon: { en: string; te: string; hi?: string };
  nearChange: boolean; // tithi changes within about 2 hours of sunrise
}

export function istYmd(now: Date = new Date()): { y: number; m: number; d: number } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get('year'), m: get('month'), d: get('day') };
}

export function describeTithi(n: number, elongation: number) {
  let tithi: { en: string; te: string; hi?: string };
  let paksha: { en: string; te: string; hi?: string };
  if (n === 15) {
    tithi = { en: 'Purnima', te: 'పౌర్ణమి' };
    paksha = { en: 'Shukla', te: 'శుక్ల' };
  } else if (n === 30) {
    tithi = { en: 'Amavasya', te: 'అమావాస్య' };
    paksha = { en: 'Krishna', te: 'కృష్ణ' };
  } else if (n < 15) {
    tithi = { en: TITHI_EN[n - 1], te: TITHI_TE[n - 1] };
    paksha = { en: 'Shukla', te: 'శుక్ల' };
  } else {
    tithi = { en: TITHI_EN[n - 16], te: TITHI_TE[n - 16] };
    paksha = { en: 'Krishna', te: 'కృష్ణ' };
  }
  let moon: { en: string; te: string; hi?: string };
  if (n === 30) moon = { en: 'New moon', te: 'అమావాస్య' };
  else if (n === 15) moon = { en: 'Full moon', te: 'పున్నమి చంద్రుడు' };
  else if (elongation < 180) moon = { en: 'Waxing moon', te: 'వృద్ధి చెందే చంద్రుడు' };
  else moon = { en: 'Waning moon', te: 'క్షీణించే చంద్రుడు' };
  return { tithi, paksha, moon };
}

export async function computeTodayPanchang(now: Date = new Date()): Promise<TodayPanchang | null> {
  const { y, m, d } = istYmd(now);
  const A = await import('astronomy-engine');
  const observer = new A.Observer(ANNAVARAM.lat, ANNAVARAM.lon, ANNAVARAM.elevation);
  const dayStartUtc = new Date(Date.UTC(y, m - 1, d, 0, 0, 0) - 5.5 * 3600 * 1000);
  const sunrise = A.SearchRiseSet(A.Body.Sun, observer, +1, dayStartUtc, 1);
  if (!sunrise) return null;
  const elongation = A.MoonPhase(sunrise.date);
  const n = Math.min(30, Math.floor(elongation / 12) + 1);
  const { tithi, paksha, moon } = describeTithi(n, elongation);
  const rem = elongation % 12;
  const nearChange = rem < 1 || rem > 11;
  return { nearChange, ymd: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, tithiNumber: n, tithi, paksha, moon };
}
