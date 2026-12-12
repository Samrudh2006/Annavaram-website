import { useEffect, useState } from 'react';
import { getSiteStatus, listPublished, type SiteStatus } from './content';
import type { AnnouncementItem } from '../data/announcements';
import type { LiveTempleStatus } from '../data/adminStore';
import { OFFICIAL_ANNOUNCEMENTS } from '../data/announcements';
import { DEFAULT_LIVE_STATUS, getLiveTempleStatus } from '../data/adminStore';

/**
 * Site content that the temple admin publishes from /admin.
 * Each hook falls back to the content bundled with the site, so a network
 * problem or an empty table never leaves a blank page for a pilgrim.
 */

interface AnnouncementRow {
  id: string;
  slug: string;
  category: { en: string; te: string; hi?: string };
  title: { en: string; te: string; hi?: string };
  summary: { en: string; te: string; hi?: string };
  verified_date: string | null;
  link: string | null;
  sort_order: number;
}

export function useAnnouncements(): AnnouncementItem[] {
  const [items, setItems] = useState<AnnouncementItem[]>(OFFICIAL_ANNOUNCEMENTS);

  useEffect(() => {
    let cancelled = false;
    listPublished<AnnouncementRow>('announcements')
      .then((rows) => {
        if (cancelled || rows.length === 0) return;
        setItems(
          rows.map((row) => ({
            id: row.id,
            category: row.category ?? { en: '', te: '' },
            title: row.title ?? { en: '', te: '' },
            summary: row.summary ?? { en: '', te: '' },
            verifiedDate: row.verified_date ?? '',
            link: row.link ?? '',
          })),
        );
      })
      .catch(() => {
        /* keep the bundled notices */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return items;
}

export function useLiveStatus(): LiveTempleStatus {
  const [status, setStatus] = useState<LiveTempleStatus>(() => getLiveTempleStatus());

  useEffect(() => {
    let cancelled = false;
    getSiteStatus()
      .then((row: SiteStatus | null) => {
        if (cancelled || !row || !row.queue_wait) return;
        setStatus({
          queueWait: row.queue_wait,
          darshanStatus: row.darshan_status as LiveTempleStatus['darshanStatus'],
          vrathamNextBatch: row.vratham_next_batch,
          updatedBy: row.updated_by,
          updatedAt: new Date(row.updated_at).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
      })
      .catch(() => {
        /* keep the local/default status */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return status || DEFAULT_LIVE_STATUS;
}
