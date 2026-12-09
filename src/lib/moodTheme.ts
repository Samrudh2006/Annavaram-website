// Adaptive mood theme: time-of-day + season/climate (user-approved feature).
// Resolves a site mood from the local date and applies it tastefully:
//   - hero imagery swaps per season from SEASON_HERO_IMAGES (one image per
//     season, drop-in paths; the site owner supplies the art - never generated)
//   - a subtle two-stop tint over the hero (season color + day-phase color)
// Missing season images fall back to the default hero photo.
// Verification: spoof with ?mood_hour=18&mood_month=6&mood_day=10 query params.

export type SeasonKey = 'summer' | 'monsoon' | 'winter' | 'kartikam';
export type DayPhase = 'morning' | 'afternoon' | 'evening' | 'night';

export type VeilLevel = 'strong' | 'medium' | 'light';

export interface MoodTheme {
  season: SeasonKey;
  phase: DayPhase;
  key: string;
  heroImage: string | null;
  // How heavy the hero's maroon veil should be over this mode's imagery.
  veil: VeilLevel;
  seasonTint: string;
  seasonOpacity: number;
  phaseTint: string;
  phaseOpacity: number;
}

// Six user-approved mood slots, real files under public/images/hero/.
// Seasons with their own art win over the day phase; summer afternoons keep
// the default hero photo. Any slot can later be replaced by a real photo.
const H = (n: string) => `/images/hero/hero-${n}.webp`;
// Night and kartikam need a light veil so the lamps read; the brighter modes keep
// a medium veil for headline legibility over the left half.
export const resolveVeil = (season: SeasonKey, phase: DayPhase): VeilLevel => {
  const img = resolveHeroImage(season, phase);
  if (!img) return 'strong';
  return 'medium';
};

// Four approved modes only: sunrise gold, monsoon, winter mist, golden sunset.
// Night hours and the Kartikam season both fall back to the evening image, so
// every slot resolves to a real file and nothing flashes in wrong.
export const resolveHeroImage = (season: SeasonKey, phase: DayPhase): string | null => {
  if (season === 'monsoon') return H('monsoon');
  if (season === 'winter') return H('winter');
  if (season === 'kartikam') return H('evening');
  if (phase === 'morning') return H('morning');
  if (phase === 'evening' || phase === 'night') return H('evening');
  return null; // summer afternoon: default hero
};

// Kartikam deepam season ~ mid-October to late November (lunar Kartika masam); the rest follows the
// Deccan climate: hot Mar-May, monsoon Jun-Sep, cool Nov-Feb.
export const resolveSeason = (month: number, day: number): SeasonKey => {
  if ((month === 9 && day >= 15) || (month === 10 && day <= 25)) return 'kartikam';
  if (month >= 2 && month <= 4) return 'summer';
  if (month >= 5 && month <= 8) return 'monsoon';
  return 'winter';
};

export const resolvePhase = (hour: number): DayPhase => {
  if (hour >= 5 && hour < 10) return 'morning';
  if (hour >= 10 && hour < 16) return 'afternoon';
  if (hour >= 16 && hour < 19) return 'evening';
  return 'night';
};

const SEASON_MOOD: Record<SeasonKey, { tint: string; opacity: number }> = {
  summer: { tint: '#E8930C', opacity: 0.06 }, // warm dry gold haze
  monsoon: { tint: '#2E7D5B', opacity: 0.07 }, // lush wet green
  winter: { tint: '#7C9BC4', opacity: 0.07 }, // cool mist
  kartikam: { tint: '#F5A623', opacity: 0.09 }, // deepam festive gold
};

const PHASE_MOOD: Record<DayPhase, { tint: string; opacity: number }> = {
  morning: { tint: '#F8C471', opacity: 0.06 }, // soft dawn gold
  afternoon: { tint: '#FFF3D6', opacity: 0.03 }, // neutral bright
  evening: { tint: '#C85A2E', opacity: 0.09 }, // sunset ember
  night: { tint: '#14264A', opacity: 0.16 }, // quiet blue night
};

export const resolveMoodTheme = (date: Date = new Date()): MoodTheme => {
  const season = resolveSeason(date.getMonth(), date.getDate());
  const phase = resolvePhase(date.getHours());
  return {
    season,
    phase,
    key: `${season}-${phase}`,
    heroImage: resolveHeroImage(season, phase),
    veil: resolveVeil(season, phase),
    seasonTint: SEASON_MOOD[season].tint,
    seasonOpacity: SEASON_MOOD[season].opacity,
    phaseTint: PHASE_MOOD[phase].tint,
    phaseOpacity: PHASE_MOOD[phase].opacity,
  };
};

// Screenshot/verification hook: ?mood_hour=18&mood_month=6&mood_day=10
export const spoofedMoodDate = (): Date | null => {
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search);
  const h = q.get('mood_hour');
  const m = q.get('mood_month');
  const d = q.get('mood_day');
  if (h === null && m === null && d === null) return null;
  const now = new Date();
  return new Date(
    now.getFullYear(),
    m !== null ? Number(m) : now.getMonth(),
    d !== null ? Number(d) : now.getDate(),
    h !== null ? Number(h) : now.getHours(),
    0,
    0,
  );
};

export const currentMoodTheme = (): MoodTheme =>
  resolveMoodTheme(spoofedMoodDate() ?? new Date());
