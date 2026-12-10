export type AdminRole = 'Executive Officer' | 'Seva Superintendent' | 'CRO Accommodation';

export interface AdminOfficerAccount {
  id: string;
  pin: string;
  name: string;
  role: AdminRole;
}

export const DEMO_ADMIN_ACCOUNTS: AdminOfficerAccount[] = [
  { id: 'EO-RATNAGIRI', pin: '1891', name: 'Executive Officer Desk', role: 'Executive Officer' },
  { id: 'SUP-VRATAM', pin: '1891', name: 'Vratham & Seva Office', role: 'Seva Superintendent' },
  { id: 'CRO-ACCOMMODATION', pin: '1891', name: 'Central Reservation Office', role: 'CRO Accommodation' },
];

export interface LiveTempleStatus {
  queueWait: string;
  darshanStatus: 'Open · Normal Flow' | 'Open · Moderate Rush' | 'Open · Festival Peak' | 'Break (Dhoopa Deepa)' | 'Status not published';
  vrathamNextBatch: string;
  updatedBy: string;
  updatedAt: string;
}

export const DEFAULT_LIVE_STATUS: LiveTempleStatus = {
  queueWait: 'Check at the temple - the Devasthanam publishes no live queue figure',
  darshanStatus: 'Status not published',
  vrathamNextBatch: 'Vratham batches 6:00 AM to 6:00 PM (official Sevas page)',
  updatedBy: 'no live feed from the Devasthanam',
  updatedAt: 'Not published',
};

const STATUS_KEY = 'annavaram-live-status';
const RECEIPTS_KEY = 'annavaram-demo-receipts';
const SESSION_KEY = 'annavaram-admin-session';

export interface DemoReceipt {
  id: string;
  itemTitle: string;
  amount: number;
  devoteeName: string;
  gotram: string;
  phone: string;
  method: 'Official SBI UPI' | 'SBI ePay / NetBanking' | 'Debit / Credit Card';
  upiRef: string;
  createdAt: string;
  is80GEligible: boolean;
}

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

export function getDemoReceipts(): DemoReceipt[] {
  try {
    const raw = localStorage.getItem(RECEIPTS_KEY);
    return raw ? (JSON.parse(raw) as DemoReceipt[]) : [];
  } catch {
    return [];
  }
}

export function addDemoReceipt(receipt: DemoReceipt): DemoReceipt[] {
  const next = [receipt, ...getDemoReceipts()].slice(0, 25);
  localStorage.setItem(RECEIPTS_KEY, JSON.stringify(next));
  return next;
}

export function getAdminSession(): AdminOfficerAccount | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AdminOfficerAccount) : null;
  } catch {
    return null;
  }
}

export function saveAdminSession(account: AdminOfficerAccount | null): void {
  if (!account) {
    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(account));
  }
}
