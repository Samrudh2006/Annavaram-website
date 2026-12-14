// Today's date in India Standard Time, without pulling the astronomy module.
// Kept apart from panchang.ts so a component that only needs the date does not
// put the 100 KB panchanga chunk on the first-load path.
export function istYmd(now: Date = new Date()): { y: number; m: number; d: number } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get('year'), m: get('month'), d: get('day') };
}
