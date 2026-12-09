import React, { useState } from 'react';
import { CheckCircle2, CreditCard, Printer, QrCode, RotateCcw, ShieldAlert } from 'lucide-react';
import { addDemoReceipt, type DemoReceipt } from '../../data/adminStore';

interface CheckoutPreset {
  id: string;
  label: string;
  amount: number;
  upiRef: string;
  is80G: boolean;
}

const PRESETS: CheckoutPreset[] = [
  { id: 'vratham', label: 'Sri Swamy Vari Paroksha Vratham', amount: 1116, upiRef: 'eosvvsd@sbi', is80G: false },
  { id: 'kalyanam', label: 'Sri Swamy Vari Nitya Kalyanam', amount: 1500, upiRef: 'eosvvsd@sbi', is80G: false },
  { id: 'annadanam', label: 'Nitya Annadanam Annual Seva (80G)', amount: 1116, upiRef: 'satyadevanityannadanam@sbi', is80G: true },
  { id: 'gopooja', label: 'Sri Gokulam Gopooja Ticket', amount: 116, upiRef: 'eoanvgosala@sbi', is80G: false },
  { id: 'ehundi', label: 'Official e-Hundi Offering', amount: 516, upiRef: 'eosvvsd@sbi', is80G: false },
];

interface SevaCheckoutDemoProps {
  onReceiptCreated?: (receipt: DemoReceipt) => void;
}

export const SevaCheckoutDemo: React.FC<SevaCheckoutDemoProps> = ({ onReceiptCreated }) => {
  const [selectedId, setSelectedId] = useState<string>('vratham');
  const [customAmount, setCustomAmount] = useState<number>(516);
  const [devoteeName, setDevoteeName] = useState<string>('');
  const [gotram, setGotram] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [method, setMethod] = useState<DemoReceipt['method']>('Official SBI UPI');
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  const activePreset = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];
  const finalAmount = selectedId === 'ehundi' ? Math.max(11, customAmount || 11) : activePreset.amount;

  const handleConfirmDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!devoteeName.trim() || !phone.trim()) return;
    const created: DemoReceipt = {
      id: `ANV-${Date.now().toString().slice(-6)}`,
      itemTitle: activePreset.label,
      amount: finalAmount,
      devoteeName: devoteeName.trim(),
      gotram: gotram.trim() || 'Not specified',
      phone: phone.trim(),
      method,
      upiRef: activePreset.upiRef,
      createdAt: new Date().toLocaleString('en-IN'),
      is80GEligible: activePreset.is80G,
    };
    addDemoReceipt(created);
    setReceipt(created);
    onReceiptCreated?.(created);
  };

  return (
    <div className="heritage-card p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <CreditCard className="w-5 h-5 text-[#F5A623]" />
          <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
            Seva & Annadanam Checkout Demo
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E0B14] text-[#F5A623] text-[11px] font-semibold">
          <ShieldAlert className="w-3.5 h-3.5" />
          Sandbox Preview · No Real Charge
        </span>
      </div>

      {!receipt ? (
        <form onSubmit={handleConfirmDemo} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label htmlFor="demo-seva" className="block font-semibold text-[#2E0B14] mb-1">Select Seva / Donation</label>
            <select
              id="demo-seva"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} {p.id === 'ehundi' ? '(Custom)' : `(₹${p.amount})`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="demo-method" className="block font-semibold text-[#2E0B14] mb-1">Payment Mode</label>
            <select
              id="demo-method"
              value={method}
              onChange={(e) => setMethod(e.target.value as DemoReceipt['method'])}
              className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
            >
              <option value="Official SBI UPI">Official SBI UPI ({activePreset.upiRef})</option>
              <option value="SBI ePay / NetBanking">SBI ePay / NetBanking</option>
              <option value="Debit / Credit Card">Debit / Credit Card</option>
            </select>
          </div>

          {selectedId === 'ehundi' && (
            <div>
              <label htmlFor="demo-amount" className="block font-semibold text-[#2E0B14] mb-1">e-Hundi Amount (₹)</label>
              <input
                id="demo-amount"
                type="number"
                min={11}
                value={customAmount}
                onChange={(e) => setCustomAmount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
              />
            </div>
          )}

          <div>
            <label htmlFor="demo-name" className="block font-semibold text-[#2E0B14] mb-1">Devotee Full Name *</label>
            <input
              id="demo-name"
              type="text"
              required
              value={devoteeName}
              onChange={(e) => setDevoteeName(e.target.value)}
              placeholder="e.g., Srikanth Sharma"
              className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
            />
          </div>

          <div>
            <label htmlFor="demo-gotram" className="block font-semibold text-[#2E0B14] mb-1">Gotram (Optional)</label>
            <input
              id="demo-gotram"
              type="text"
              value={gotram}
              onChange={(e) => setGotram(e.target.value)}
              placeholder="e.g., Bharadwajasa"
              className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
            />
          </div>

          <div>
            <label htmlFor="demo-phone" className="block font-semibold text-[#2E0B14] mb-1">Mobile / WhatsApp *</label>
            <input
              id="demo-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 9848012345"
              className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-[#2E0B14]"
            />
          </div>

          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-sm font-semibold text-[#2E0B14]">
              Total Payable (Demo): <span className="text-lg">₹{finalAmount.toLocaleString('en-IN')}</span>
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#2E0B14] text-[#F5A623] font-semibold hover:bg-[#2E0B14]/90 cursor-pointer"
            >
              Generate Sandbox Receipt
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-2xl border-2 border-[#F5A623] bg-[#FBF7F0] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E0B14]/15 pb-3">
            <div className="flex items-center gap-2 text-[#2E0B14]">
              <CheckCircle2 className="w-5 h-5 text-[#F5A623]" />
              <div>
                <strong className="text-sm block">Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam</strong>
                <span className="text-[11px] text-[#2E0B14]/75">Sandbox Presentation Receipt · Annavaram</span>
              </div>
            </div>
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#2E0B14] text-[#F5A623]">
              {receipt.id}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[#2E0B14]/70 block">Seva / Trust</span>
              <strong className="text-[#2E0B14]">{receipt.itemTitle}</strong>
            </div>
            <div>
              <span className="text-[#2E0B14]/70 block">Amount (Demo)</span>
              <strong className="text-[#2E0B14]">₹{receipt.amount.toLocaleString('en-IN')}</strong>
            </div>
            <div>
              <span className="text-[#2E0B14]/70 block">Devotee</span>
              <strong className="text-[#2E0B14]">{receipt.devoteeName}</strong>
            </div>
            <div>
              <span className="text-[#2E0B14]/70 block">Gotram</span>
              <strong className="text-[#2E0B14]">{receipt.gotram}</strong>
            </div>
            <div>
              <span className="text-[#2E0B14]/70 block">Payment Mode</span>
              <strong className="text-[#2E0B14]">{receipt.method}</strong>
            </div>
            <div>
              <span className="text-[#2E0B14]/70 block">Target UPI Ref</span>
              <strong className="font-mono text-[#2E0B14]">{receipt.upiRef}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2E0B14]/15 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#2E0B14]/75">
              <QrCode className="w-4 h-4 text-[#F5A623]" />
              {receipt.is80GEligible
                ? 'Section 80G Tax Exemption Eligible (Production)'
                : 'Present Receipt ID at Temple Counter (Sandbox Demo)'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#2E0B14] text-[#F5A623] font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Receipt
              </button>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#2E0B14]/30 text-[#2E0B14] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                New Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
