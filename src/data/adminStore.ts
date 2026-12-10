export interface LiveTempleStatus {
  queueWait: string;
  darshanStatus: 'Open · Normal Flow' | 'Open · Moderate Rush' | 'Open · Festival Peak' | 'Break (Dhoopa Deepa)' | 'Status not published';
  vrathamNextBatch: string;
  updatedBy: string;
  updatedAt: string;
}

/**
 * Shown until the temple publishes a live queue figure. The Devasthanam does not publish one,
 * so this is deliberately worded as "not published" rather than as a live estimate.
 */
export const DEFAULT_LIVE_STATUS: LiveTempleStatus = {
  queueWait: 'Check at the temple - the Devasthanam publishes no live queue figure',
  darshanStatus: 'Status not published',
  vrathamNextBatch: 'Vratham batches 6:00 AM to 6:00 PM (official Sevas page)',
  updatedBy: 'no live feed from the Devasthanam',
  updatedAt: 'Not published',
};

const STATUS_KEY = 'annavaram-live-status';

export function getLiveTempleStatus(): LiveTempleStatus {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    return raw ? (JSON.parse(raw) as LiveTempleStatus) : DEFAULT_LIVE_STATUS;
  } catch {
    return DEFAULT_LIVE_STATUS;
  }
}

export function saveLiveTempleStatus(status: LiveTempleStatus): void {
  localStorage.setItem(STATUS_KEY, JSON.stringify(status));
}
