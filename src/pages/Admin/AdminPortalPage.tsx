import React, { useState } from 'react';
import {
  BellPlus,
  Building2,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  FileText,
  Lock,
  LogOut,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { OFFICIAL_BANK_ACCOUNTS, TRUST_BOARD_DETAILS } from '../../data/devasthanamServices';
import {
  DEMO_ADMIN_ACCOUNTS,
  getAdminSession,
  getDemoReceipts,
  getLiveTempleStatus,
  saveAdminSession,
  saveLiveTempleStatus,
  type AdminOfficerAccount,
  type DemoReceipt,
  type LiveTempleStatus,
} from '../../data/adminStore';
import { SevaCheckoutDemo } from '../../components/Payments/SevaCheckoutDemo';

export interface DemoNotice {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
}

const STORAGE_KEY = 'annavaram-demo-admin-notices';

export const AdminPortalPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [session, setSession] = useState<AdminOfficerAccount | null>(() => getAdminSession());
  const [selectedOfficerId, setSelectedOfficerId] = useState(DEMO_ADMIN_ACCOUNTS[0].id);
  const [accessPin, setAccessPin] = useState('1891');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'notices' | 'sevas' | 'payments' | 'governance'>('notices');

  const [notices, setNotices] = useState<DemoNotice[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoNotice[]) : [];
    } catch {
      return [];
    }
  });

  const [liveStatus, setLiveStatus] = useState<LiveTempleStatus>(() => getLiveTempleStatus());
  const [statusSavedMsg, setStatusSavedMsg] = useState('');
  const [receipts, setReceipts] = useState<DemoReceipt[]>(() => getDemoReceipts());

  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('Festival Update');
  const [summaryInput, setSummaryInput] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const account = DEMO_ADMIN_ACCOUNTS.find((a) => a.id === selectedOfficerId);
    if (!account || accessPin.trim() !== account.pin) {
      setAuthError('Invalid demo PIN. Use 1891 for the presentation preview.');
      return;
    }
    setAuthError('');
    saveAdminSession(account);
    setSession(account);
  };

  const handleLogout = () => {
    saveAdminSession(null);
    setSession(null);
  };

  const saveNotices = (next: DemoNotice[]) => {
    setNotices(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || !summaryInput.trim()) return;
    const next: DemoNotice[] = [
      {
        id: `demo-${Date.now()}`,
        category: categoryInput,
        title: titleInput.trim(),
        summary: summaryInput.trim(),
        date: new Date().toLocaleDateString('en-IN'),
      },
      ...notices,
    ];
    saveNotices(next);
    setTitleInput('');
    setSummaryInput('');
  };

  const handleDeleteNotice = (id: string) => {
    saveNotices(notices.filter((n) => n.id !== id));
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: LiveTempleStatus = {
      ...liveStatus,
      updatedBy: session?.role ?? 'Temple Admin',
      updatedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    saveLiveTempleStatus(updated);
    setLiveStatus(updated);
    setStatusSavedMsg('Live Darshan status updated across the website (local preview).');
    setTimeout(() => setStatusSavedMsg(''), 3500);
  };

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'DEVASTHANAM ADMINISTRATION PREVIEW', te: 'దేవస్థానం అడ్మిన్ పోర్టల్ (డెమో)' }}
        title={{ en: 'Executive Officer & Trust Admin Portal', te: 'కార్యనిర్వహణాధికారి & పరిపాలన పోర్టల్' }}
        subtitle={{
          en: 'Role-based temple administration workspace for publishing notices, updating live queue wait times, and testing Seva/Annadanam payment receipts.',
          te: 'ఆలయ అధికారులు ప్రకటనలు, దర్శన క్యూ సమయాలు మరియు చెల్లింపు రసీదులను నిర్వహించే డెమో పోర్టల్.',
        }}
        breadcrumb={{ en: 'Admin Portal', te: 'అడ్మిన్ పోర్టల్' }}
        image="/images/official/darshan2.webp"
      />

      <section className="py-16 bg-[#FBF7F0]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl bg-[#2E0B14] text-[#FBF7F0] p-4 sm:p-5 border border-[#F5A623]/60 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
            <p className={`text-xs sm:text-sm leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t({
                en: 'Presentation Sandbox Mode: Role sign-in, queue updates, and checkout receipts persist in your browser for Devasthanam review. Production deployment connects this UI to AP Endowments / Supabase Auth & SBI ePay.',
                te: 'ప్రదర్శన (డెమో) మోడ్: ఇందులో రియల్ బ్యాంక్ చెల్లింపులు లేవు. అధికారిక లావాదేవీలు aptemples.ap.gov.in లోనే ఉంటాయి.',
              })}
            </p>
          </div>

          {!session ? (
            <div className="max-w-md mx-auto heritage-card p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-[#2E0B14] text-[#F5A623]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    {t({ en: 'Devasthanam Staff Sign-In', te: 'అధికారి లాగిన్ (డెమో)' })}
                  </h2>
                  <p className="text-xs text-[#2E0B14]/75">
                    {t({ en: 'Role-based access · Demo PIN: 1891', te: 'అధికారి పాత్రను ఎంచుకోండి · పిన్: 1891' })}
                  </p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="admin-role" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Officer Desk / Role
                  </label>
                  <select
                    id="admin-role"
                    value={selectedOfficerId}
                    onChange={(e) => setSelectedOfficerId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                  >
                    {DEMO_ADMIN_ACCOUNTS.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.role} ({acc.id})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-pin" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Access PIN (Demo: 1891)
                  </label>
                  <input
                    id="admin-pin"
                    type="password"
                    value={accessPin}
                    onChange={(e) => setAccessPin(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                  />
                </div>
                {authError && <p className="text-xs font-semibold text-[#2E0B14]">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14]/90 text-[#F5A623] font-semibold text-sm border border-[#F5A623]/50 transition-colors cursor-pointer"
                >
                  {t({ en: 'Sign In to Admin Workspace', te: 'అడ్మిన్ పోర్టల్ తెరవండి' })}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2E0B14]/20">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-[#F5A623] bg-[#2E0B14] px-3 py-1 rounded-full">
                    {session.role} · {session.id}
                  </span>
                  <span className="text-xs text-[#2E0B14]/75">{session.name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#2E0B14]/30 text-xs font-semibold text-[#2E0B14] hover:border-[#F5A623] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'notices', label: 'Notice Board Publisher', icon: BellPlus },
                    { id: 'sevas', label: 'Live Darshan & Queue Control', icon: CalendarClock },
                    { id: 'payments', label: 'Payments, E-Hundi & Receipts', icon: CreditCard },
                    { id: 'governance', label: 'Trust Board, RTI & Gokulam', icon: Building2 },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#2E0B14] text-[#F5A623]'
                          : 'bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/25 hover:border-[#F5A623]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'notices' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form onSubmit={handleAddNotice} className="lg:col-span-5 heritage-card p-6 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Publish Announcement
                    </h3>
                    <p className="text-xs text-[#2E0B14]/75">
                      Notices published here appear in the homepage Announcement Band immediately.
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Category</label>
                      <select
                        value={categoryInput}
                        onChange={(e) => setCategoryInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14]"
                      >
                        <option>Festival Update</option>
                        <option>Darshan Notice</option>
                        <option>Annadanam & E-Hundi</option>
                        <option>Accommodation Update</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Notice Title</label>
                      <input
                        type="text"
                        value={titleInput}
                        onChange={(e) => setTitleInput(e.target.value)}
                        placeholder="e.g., Special Kartika Masam Queue Timings"
                        className="w-full px-3 py-2 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Summary</label>
                      <textarea
                        rows={3}
                        value={summaryInput}
                        onChange={(e) => setSummaryInput(e.target.value)}
                        placeholder="Concise official update for pilgrims..."
                        className="w-full px-3 py-2 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-[#F5A623] text-[#2E0B14] text-xs font-semibold cursor-pointer"
                    >
                      Publish to Notice Board
                    </button>
                  </form>

                  <div className="lg:col-span-7 heritage-card p-6 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Published Demo Notices ({notices.length})
                    </h3>
                    {notices.length === 0 ? (
                      <p className="text-xs text-[#2E0B14]/75">
                        No custom demo notices added yet. Use the form on the left to publish one.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {notices.map((n) => (
                          <div key={n.id} className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20 flex justify-between gap-3">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#F5A623] bg-[#2E0B14] px-2 py-0.5 rounded-full">
                                {n.category} · {n.date}
                              </span>
                              <h4 className="font-semibold text-sm text-[#2E0B14] mt-1">{n.title}</h4>
                              <p className="text-xs text-[#2E0B14]/75 mt-0.5">{n.summary}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteNotice(n.id)}
                              aria-label="Remove demo notice"
                              className="p-2 text-[#2E0B14]/60 hover:text-[#2E0B14] self-start cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'sevas' && (
                <form onSubmit={handleSaveStatus} className="heritage-card p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Live Darshan Queue & Vratham Control
                    </h3>
                    <span className="text-xs text-[#2E0B14]/75">
                      Last updated: {liveStatus.updatedAt} ({liveStatus.updatedBy})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#2E0B14] mb-1">Sanctum Darshan Status</label>
                      <select
                        value={liveStatus.darshanStatus}
                        onChange={(e) =>
                          setLiveStatus({
                            ...liveStatus,
                            darshanStatus: e.target.value as LiveTempleStatus['darshanStatus'],
                          })
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
                      >
                        <option value="Open · Normal Flow">Open · Normal Flow</option>
                        <option value="Open · Moderate Rush">Open · Moderate Rush</option>
                        <option value="Open · Festival Peak">Open · Festival Peak</option>
                        <option value="Break (Dhoopa Deepa)">Break (Dhoopa Deepa)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-[#2E0B14] mb-1">Free Darshan Queue Wait</label>
                      <input
                        type="text"
                        value={liveStatus.queueWait}
                        onChange={(e) => setLiveStatus({ ...liveStatus, queueWait: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#2E0B14] mb-1">Vratham Batch Announcement</label>
                      <input
                        type="text"
                        value={liveStatus.vrathamNextBatch}
                        onChange={(e) => setLiveStatus({ ...liveStatus, vrathamNextBatch: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#2E0B14] text-[#F5A623] text-xs font-semibold cursor-pointer"
                    >
                      Save Live Status (Updates Darshan Page)
                    </button>
                    {statusSavedMsg && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14]">
                        <CheckCircle2 className="w-4 h-4 text-[#F5A623]" />
                        {statusSavedMsg}
                      </span>
                    )}
                  </div>
                </form>
              )}

              {activeTab === 'payments' && (
                <div className="space-y-6">
                  <SevaCheckoutDemo onReceiptCreated={(rec) => setReceipts((prev) => [rec, ...prev])} />

                  <div className="heritage-card p-6 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Sandbox Receipts Ledger ({receipts.length})
                    </h3>
                    {receipts.length === 0 ? (
                      <p className="text-xs text-[#2E0B14]/75">
                        No sandbox receipts generated yet. Create one above to preview how Seva, Annadanam, and e-Hundi transactions appear in the admin ledger.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#2E0B14] text-[#F5A623]">
                            <tr>
                              <th className="p-3">Receipt ID</th>
                              <th className="p-3">Seva / Trust</th>
                              <th className="p-3">Devotee</th>
                              <th className="p-3">Mode</th>
                              <th className="p-3 text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#2E0B14]/15">
                            {receipts.map((r) => (
                              <tr key={r.id}>
                                <td className="p-3 font-mono font-semibold text-[#2E0B14]">{r.id}</td>
                                <td className="p-3 text-[#2E0B14]">{r.itemTitle}</td>
                                <td className="p-3 text-[#2E0B14]/80">{r.devoteeName}</td>
                                <td className="p-3 text-[#2E0B14]/75">{r.method}</td>
                                <td className="p-3 text-right font-semibold text-[#2E0B14]">₹{r.amount.toLocaleString('en-IN')}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#2E0B14]/15 text-xs text-[#2E0B14]/75">
                      <strong>Official Treasury Accounts Linked:</strong>{' '}
                      {OFFICIAL_BANK_ACCOUNTS.map((b) => `${b.bank} (${b.ifsc} · ${b.accountNo})`).join(' | ')}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'governance' && (
                <div className="heritage-card p-6 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    Trust Board, RTI, Tenders & Sri Gokulam
                  </h3>
                  <p className="text-xs text-[#2E0B14]/75">{TRUST_BOARD_DETAILS.heading}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {TRUST_BOARD_DETAILS.members.map((m) => (
                      <div key={m.sl} className="p-3.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20">
                        <strong className="text-[#2E0B14] block">{m.sl}. {m.name}</strong>
                        <span className="text-[#2E0B14]/75">{m.designation}</span>
                      </div>
                    ))}
                  </div>
                  <a
                    href={OFFICIAL_PORTALS.devasthanamHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#2E0B14] underline"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>View Official NIC Portal (RTI & Tenders)</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
