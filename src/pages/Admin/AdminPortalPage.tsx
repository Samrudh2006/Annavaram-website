import React, { useState } from 'react';
import {
  BellPlus,
  Building2,
  CalendarClock,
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
  const [loggedIn, setLoggedIn] = useState(false);
  const [officerId, setOfficerId] = useState('EO-RATNAGIRI-DEMO');
  const [accessPin, setAccessPin] = useState('••••••');
  const [activeTab, setActiveTab] = useState<'notices' | 'sevas' | 'payments' | 'governance'>('notices');

  const [notices, setNotices] = useState<DemoNotice[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoNotice[]) : [];
    } catch {
      return [];
    }
  });

  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('Festival Update');
  const [summaryInput, setSummaryInput] = useState('');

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
        date: 'Demo Preview',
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

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'DEVASTHANAM ADMINISTRATION PREVIEW', te: 'దేవస్థానం అడ్మిన్ పోర్టల్ (డెమో)' }}
        title={{ en: 'Executive Officer & Trust Admin Portal', te: 'కార్యనిర్వహణాధికారి & పరిపాలన పోర్టల్' }}
        subtitle={{
          en: 'Interactive pitch demonstration showing how temple administrators can publish notices, manage darshan/seva schedules, and connect official payment gateways.',
          te: 'ఆలయ అధికారులు ప్రకటనలు, దర్శన వేళలు మరియు అధికారిక చెల్లింపు గేట్‌వేలను ఎలా నిర్వహించవచ్చో చూపే డెమో పోర్టల్.',
        }}
        breadcrumb={{ en: 'Admin Portal (Demo)', te: 'అడ్మిన్ పోర్టల్' }}
        image="/images/official/darshan2.webp"
      />

      <section className="py-16 bg-[#FBF7F0]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Honest Pitch/Demo Banner */}
          <div className="mb-8 rounded-2xl bg-[#2E0B14] text-[#FBF7F0] p-4 sm:p-5 border border-[#F5A623]/60 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
            <p className={`text-xs sm:text-sm leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t({
                en: 'Pitch & Architecture Preview Mode: Authentication and notice publishing run locally in your browser (no production server or live payment gateway is connected yet). Official transactions remain on aptemples.ap.gov.in and annavaramdevasthanam.nic.in.',
                te: 'ఇది ప్రదర్శన (డెమో) మోడ్ మాత్రమే: ఇందులో రియల్ బ్యాంక్ చెల్లింపులు లేదా ప్రభుత్వ సర్వర్ కనెక్షన్ లేదు.',
              })}
            </p>
          </div>

          {!loggedIn ? (
            <div className="max-w-md mx-auto heritage-card p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-[#2E0B14] text-[#F5A623]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    {t({ en: 'Devasthanam Admin Sign-In', te: 'అధికారి లాగిన్ (డెమో)' })}
                  </h2>
                  <p className="text-xs text-[#2E0B14]/75">
                    {t({ en: 'For official Trust & EO presentation', te: 'ఆలయ ట్రస్ట్ బోర్డు ప్రదర్శన కోసం' })}
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setLoggedIn(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="admin-id" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Officer / Department ID
                  </label>
                  <input
                    id="admin-id"
                    type="text"
                    value={officerId}
                    onChange={(e) => setOfficerId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                  />
                </div>
                <div>
                  <label htmlFor="admin-pin" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Demo Access Key
                  </label>
                  <input
                    id="admin-pin"
                    type="password"
                    value={accessPin}
                    onChange={(e) => setAccessPin(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14]/90 text-[#F5A623] font-semibold text-sm border border-[#F5A623]/50 transition-colors cursor-pointer"
                >
                  {t({ en: 'Launch Demo Admin Workspace', te: 'డెమో అడ్మిన్ పోర్టల్ తెరవండి' })}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top Admin Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2E0B14]/20">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-[#F5A623] bg-[#2E0B14] px-3 py-1 rounded-full">
                    Signed in: {officerId} (Demo)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLoggedIn(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#2E0B14]/30 text-xs font-semibold text-[#2E0B14] hover:border-[#F5A623] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Exit Demo</span>
                </button>
              </div>

              {/* Admin Tabs */}
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'notices', label: 'Notice Board Publisher', icon: BellPlus },
                    { id: 'sevas', label: 'Darshan & Seva Schedule', icon: CalendarClock },
                    { id: 'payments', label: 'Payment Gateway & E-Hundi', icon: CreditCard },
                    { id: 'governance', label: 'RTI, Tenders & Sri Gokulam', icon: Building2 },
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

              {/* Tab 1: Live Notice Board Publisher */}
              {activeTab === 'notices' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <form onSubmit={handleAddNotice} className="lg:col-span-5 heritage-card p-6 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Publish Announcement (Demo)
                    </h3>
                    <p className="text-xs text-[#2E0B14]/75">
                      Notices published here appear immediately in the website’s Announcement Band (stored locally in this browser).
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
                      Publish to Demo Notice Board
                    </button>
                  </form>

                  <div className="lg:col-span-7 heritage-card p-6 space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                      Custom Demo Notices ({notices.length})
                    </h3>
                    {notices.length === 0 ? (
                      <p className="text-xs text-[#2E0B14]/75">
                        No custom demo notices added yet. Use the form on the left to test publishing a live announcement.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {notices.map((n) => (
                          <div key={n.id} className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20 flex justify-between gap-3">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#F5A623] bg-[#2E0B14] px-2 py-0.5 rounded-full">
                                {n.category}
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

              {/* Tab 2: Darshan & Seva Schedule */}
              {activeTab === 'sevas' && (
                <div className="heritage-card p-6 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    Darshan, Vratham & Cottage Management Preview
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2E0B14]/75">
                    In production, this module connects to the AP Endowments TMS database to adjust batch quotas, festival overrides, and CRO room availability (`08868-239999`) in real time.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20">
                      <strong className="block text-sm text-[#2E0B14]">Satyanarayana Vratham</strong>
                      <span className="text-[#2E0B14]/75">Tiers: ₹300 · ₹1,000 · ₹1,500</span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20">
                      <strong className="block text-sm text-[#2E0B14]">Paroksha Vratham</strong>
                      <span className="text-[#2E0B14]/75">Remote e-Seva + Postal Prasadam: ₹1,116</span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20">
                      <strong className="block text-sm text-[#2E0B14]">Seegra / Pradakshina</strong>
                      <span className="text-[#2E0B14]/75">Queue: Seegra ₹200 · Pradakshina ₹300 (6 AM – 9 PM)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Payment Gateway & E-Hundi Readiness */}
              {activeTab === 'payments' && (
                <div className="heritage-card p-6 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    Official Payment Gateway & E-Hundi Integration Blueprint
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2E0B14]/75">
                    Designed for direct integration with **AP Endowments / SBI ePay / Razorpay / UPI** once official Devasthanam merchant credentials are onboarded:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {[
                      {
                        title: 'E-Hundi & General Donations',
                        desc: 'Direct UPI, Debit/Credit Card, and NetBanking settlement into official Devasthanam treasury accounts with instant digital receipt.',
                      },
                      {
                        title: 'Nitya Annadanam & Permanent Schemes',
                        desc: 'Dedicated donor trust receipts for daily Annadanam meals and permanent endowment schemes.',
                      },
                      {
                        title: 'Vratham, Kalyanam & Darshan Ticketing',
                        desc: 'QR-coded e-tickets for Satyanarayana Swamy Vratham, Nitya Kalyanam, and Seegra Darshanam.',
                      },
                      {
                        title: 'CRO Hilltop Cottage Reservations',
                        desc: 'Deposit & tariff settlement for Sri Seetha Rama Choultry, Prakash Sadan, Satya Niketan, Hari Hara Sadan and Siva Sadan.',
                      },
                    ].map((mod) => (
                      <div key={mod.title} className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20 space-y-1">
                        <strong className="text-sm text-[#2E0B14]">{mod.title}</strong>
                        <p className="text-[#2E0B14]/75 leading-relaxed">{mod.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Governance (RTI, Tenders, Trust Board & Sri Gokulam) */}
              {activeTab === 'governance' && (
                <div className="heritage-card p-6 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                    Governance, RTI, Tenders & Sri Gokulam
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2E0B14]/75">
                    Matches the statutory transparency modules of <strong>annavaramdevasthanam.nic.in</strong>:
                  </p>
                  <ul className="space-y-2 text-xs text-[#2E0B14]/80 list-disc pl-5">
                    <li><strong>Tenders & e-Procurement:</strong> Publish civil, electrical, sanitation, and prasadam supply tender PDFs.</li>
                    <li><strong>RTI & Trust Board:</strong> Publish statutory Right to Information disclosures and Trust Board resolutions.</li>
                    <li><strong>Sri Gokulam & Charitable Activities:</strong> Manage temple goshala updates and charitable outreach programs.</li>
                  </ul>
                  <a
                    href={OFFICIAL_PORTALS.devasthanamHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#2E0B14] underline"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>View Current Official NIC Portal</span>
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
