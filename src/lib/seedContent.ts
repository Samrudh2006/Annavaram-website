import { supabase } from './supabase';
import { DAILY_TEMPLE_SCHEDULE } from '../data/darshan';
import { FESTIVALS_LIST } from '../data/festivals';
import { SEVAS_LIST } from '../data/sevas';
import { GALLERY_PHOTOS } from '../data/gallery';
import { OFFICIAL_ANNOUNCEMENTS } from '../data/announcements';
import { ACCOMMODATION_TARIFF_LIST, HALLS_TARIFF_LIST } from '../data/devasthanamServices';
import { TEMPLE_HERO, TEMPLE_INTRO } from '../data/temple';
import { VERIFICATION_DATE } from '../data/officialLinks';
import type { ContentTable } from './content';

/** First ₹ amount in a label such as "₹300 (Normal) · ₹1,000 (Special)". */
function firstRupee(text: string): number | null {
  const match = text.match(/₹\s?([\d,]+)/);
  if (!match) return null;
  return Number(match[1].replace(/,/g, ''));
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);

function rowsByTable(): Record<ContentTable, Array<Record<string, unknown>>> {
  return {
    temple_timings: DAILY_TEMPLE_SCHEDULE.map((item, index) => ({
      slug: `timing-${index + 1}`,
      time_label: item.time,
      ritual: item.ritual,
      notes: item.notes,
      sort_order: index,
      published: true,
    })),

    festivals: FESTIVALS_LIST.map((item, index) => ({
      slug: item.id,
      name: item.name,
      lunar_timing: item.lunarTiming,
      season: item.season,
      highlight: item.highlight,
      description: item.description,
      image: item.image,
      source_url: item.sourceUrl,
      last_verified: VERIFICATION_DATE,
      sort_order: index,
      published: true,
    })),

    sevas: SEVAS_LIST.map((item, index) => ({
      slug: item.id,
      title: item.title,
      category: item.category,
      description: item.description,
      rate: item.rate,
      price_rs: firstRupee(item.rate.en),
      timing: item.timing,
      booking_url: item.bookingUrl,
      image: item.image,
      source_url: item.sourceUrl,
      last_verified: VERIFICATION_DATE,
      sort_order: index,
      published: true,
    })),

    halls_tariffs: [
      ...HALLS_TARIFF_LIST.map((item, index) => ({
        slug: `hall-${item.sl}`,
        name: { en: item.name, te: item.name },
        category: 'hall',
        rent_rs: item.rentRs,
        sort_order: index,
        published: true,
      })),
      ...ACCOMMODATION_TARIFF_LIST.map((item, index) => ({
        slug: `room-${item.sl}`,
        name: { en: item.name, te: item.name },
        category: 'room',
        rooms: item.rooms,
        rent_rs: item.rentRs,
        sort_order: 100 + index,
        published: true,
      })),
    ],

    gallery_items: GALLERY_PHOTOS.map((item, index) => ({
      slug: item.id,
      src: item.src,
      title: item.title,
      caption: item.caption,
      category: item.category,
      attribution: item.attribution,
      sort_order: index,
      published: true,
    })),

    announcements: OFFICIAL_ANNOUNCEMENTS.map((item, index) => ({
      slug: item.id,
      category: item.category,
      title: item.title,
      summary: item.summary,
      verified_date: item.verifiedDate,
      link: item.link,
      pinned: index === 0,
      sort_order: index,
      published: true,
    })),

    // Seeded from supabase/mitra-knowledge.sql, which holds the verified facts the
    // assistant answers from. Rows are edited in the admin, not seeded from here.
    mitra_knowledge: [],

    page_content: [
      {
        page: 'home',
        block_key: 'hero.title',
        title: { en: TEMPLE_HERO.englishTitle, te: TEMPLE_HERO.teluguTitle },
        body: TEMPLE_HERO.location,
        sort_order: 0,
        published: true,
      },
      {
        page: 'home',
        block_key: 'intro.heading',
        title: TEMPLE_INTRO.heading,
        body: TEMPLE_INTRO.eyebrow,
        sort_order: 10,
        published: true,
      },
      ...TEMPLE_INTRO.paragraphs.map((paragraph, index) => ({
        page: 'home',
        block_key: `intro.paragraph.${index + 1}`,
        title: { en: `Introduction paragraph ${index + 1}`, te: `పరిచయం పేరా ${index + 1}` },
        body: paragraph,
        sort_order: 20 + index,
        published: true,
      })),
    ],
  };
}

export interface SeedReport {
  table: string;
  inserted: number;
  error?: string;
}

/**
 * One-time import of the content the site already ships with into the database.
 * Existing rows with the same slug are skipped, so running it twice is safe.
 */
export async function seedFromBuiltInContent(): Promise<SeedReport[]> {
  const report: SeedReport[] = [];
  const data = rowsByTable();

  for (const [table, rows] of Object.entries(data) as Array<[ContentTable, Array<Record<string, unknown>>]>) {
    if (rows.length === 0) {
      report.push({ table, inserted: 0 });
      continue;
    }
    const { error } = await supabase.from(table).upsert(rows, {
      onConflict: table === 'page_content' ? 'page,block_key' : 'slug',
      ignoreDuplicates: true,
    });
    if (error) {
      report.push({ table, inserted: 0, error: error.message });
      continue;
    }
    report.push({ table, inserted: rows.length });
  }

  return report;
}

export function builtInRowCounts(): Record<ContentTable, number> {
  const data = rowsByTable();
  return Object.fromEntries(
    (Object.keys(data) as ContentTable[]).map((table) => [table, data[table].length]),
  ) as Record<ContentTable, number>;
}

export { slugify };
