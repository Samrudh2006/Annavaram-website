import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BellPlus,
  Building2,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  Database,
  FileText,
  Images,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  IndianRupee,
  Clock3,
  Eye,
  EyeOff,
} from 'lucide-react';
import { PageHero } from '../../components/Hero/PageHero';
import { supabase } from '../../lib/supabase';
import {
  countRows,
  deleteRow,
  getSiteStatus,
  listAll,
  readBi,
  saveRow,
  saveSiteStatus,
  setPublished,
  type ContentTable,
  type ContentRow,
  type SiteStatus,
} from '../../lib/content';
import { builtInRowCounts, seedFromBuiltInContent, slugify } from '../../lib/seedContent';

type FieldType = 'bi' | 'biText' | 'text' | 'textArea' | 'number' | 'bool' | 'date' | 'select';

interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  required?: boolean;
  hint?: string;
  full?: boolean;
}

interface ResourceDef {
  table: ContentTable;
  label: string;
  titleKey: string;
  fields: FieldDef[];
  group: 'operations' | 'content' | 'publishing';
  slugFrom?: string;
}

const RESOURCES: ResourceDef[] = [
  {
    table: 'temple_timings',
    label: 'Temple timings',
    titleKey: 'ritual',
    group: 'operations',
    slugFrom: 'time_label',
    fields: [
      { key: 'time_label', label: 'Time', type: 'text', required: true, hint: 'e.g. 03:30 AM or 06:00 AM – 06:00 PM' },
      { key: 'ritual', label: 'Ritual', type: 'bi', required: true },
      { key: 'notes', label: 'Notes', type: 'biText', full: true },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'festivals',
    label: 'Festivals',
    titleKey: 'name',
    group: 'content',
    slugFrom: 'name',
    fields: [
      { key: 'name', label: 'Festival name', type: 'bi', required: true },
      { key: 'lunar_timing', label: 'Lunar timing', type: 'bi' },
      {
        key: 'season',
        label: 'Season',
        type: 'select',
        options: ['Spring-Summer', 'Monsoon', 'Autumn-Winter'],
      },
      { key: 'starts_on', label: 'Starts on', type: 'date' },
      { key: 'ends_on', label: 'Ends on', type: 'date' },
      { key: 'highlight', label: 'Featured on the festivals page', type: 'bool' },
      { key: 'description', label: 'Description', type: 'biText', full: true },
      { key: 'image', label: 'Image path or URL', type: 'text', full: true },
      { key: 'source_url', label: 'Official source URL', type: 'text', full: true },
      { key: 'last_verified', label: 'Last verified', type: 'date' },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'sevas',
    label: 'Sevas & prices',
    titleKey: 'title',
    group: 'content',
    slugFrom: 'title',
    fields: [
      { key: 'title', label: 'Seva name', type: 'bi', required: true },
      { key: 'category', label: 'Category', type: 'bi' },
      { key: 'rate', label: 'Rate shown to pilgrims', type: 'bi', hint: 'e.g. ₹300 (Normal) · ₹1,000 (Special)' },
      { key: 'price_rs', label: 'Lowest price (₹)', type: 'number' },
      { key: 'timing', label: 'Timing', type: 'bi' },
      { key: 'description', label: 'Description', type: 'biText', full: true },
      { key: 'booking_url', label: 'Booking URL', type: 'text', full: true },
      { key: 'image', label: 'Image path or URL', type: 'text', full: true },
      { key: 'source_url', label: 'Official source URL', type: 'text', full: true },
      { key: 'last_verified', label: 'Last verified', type: 'date' },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'mitra_knowledge',
    label: 'Seva Mitra knowledge',
    titleKey: 'title_en',
    group: 'content',
    slugFrom: 'title_en',
    fields: [
      { key: 'slug', label: 'Slug', type: 'text', required: true, hint: 'stable id, e.g. vratham' },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: ['darshan', 'sevas', 'stay', 'travel', 'rules', 'institutions', 'practical', 'history', 'booking'],
      },
      { key: 'title_en', label: 'Title (English)', type: 'text', required: true },
      { key: 'title_te', label: 'Title (Telugu)', type: 'text' },
      { key: 'body_en', label: 'Fact (English)', type: 'textArea', required: true, full: true, hint: 'The assistant answers only from this text.' },
      { key: 'body_te', label: 'Fact (Telugu)', type: 'textArea', full: true },
      { key: 'keywords', label: 'Keywords', type: 'text', full: true, hint: 'words pilgrims type, e.g. vratham rate 300 paroksha' },
      {
        key: 'source_label',
        label: 'Source type',
        type: 'select',
        options: ['official', 'published', 'general'],
      },
      { key: 'source_name', label: 'Source name', type: 'text' },
      { key: 'source_url', label: 'Source URL', type: 'text', full: true },
      { key: 'verified_on', label: 'Verified on', type: 'date' },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'halls_tariffs',
    label: 'Halls & room tariff',
    titleKey: 'name',
    group: 'content',
    slugFrom: 'name',
    fields: [
      { key: 'name', label: 'Hall or room', type: 'bi', required: true },
      {
        key: 'category',
        label: 'Type',
        type: 'select',
        options: ['hall', 'room', 'cottage', 'stage', 'parking', 'other'],
      },
      { key: 'rooms', label: 'Rooms', type: 'number' },
      { key: 'rent_rs', label: 'Rent (₹)', type: 'number' },
      { key: 'notes', label: 'Notes', type: 'biText', full: true },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'gallery_items',
    label: 'Gallery',
    titleKey: 'title',
    group: 'content',
    slugFrom: 'title',
    fields: [
      { key: 'src', label: 'Image path or URL', type: 'text', required: true, full: true },
      { key: 'title', label: 'Title', type: 'bi' },
      { key: 'category', label: 'Category', type: 'select', options: [
        'Temple Architecture',
        'Divine Moments',
        'Festivals',
        'Ratnagiri',
        'Temple Events',
        'Surroundings',
      ] },
      { key: 'caption', label: 'Caption', type: 'biText', full: true },
      { key: 'attribution', label: 'Photo credit', type: 'text' },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'page_content',
    label: 'Page content',
    titleKey: 'block_key',
    group: 'content',
    fields: [
      {
        key: 'page',
        label: 'Page',
        type: 'select',
        options: ['home', 'darshan', 'festivals', 'stay-guide', 'faq', 'about'],
        required: true,
      },
      { key: 'block_key', label: 'Block key', type: 'text', required: true, hint: 'e.g. hero.title' },
      { key: 'title', label: 'Heading', type: 'bi' },
      { key: 'body', label: 'Body', type: 'biText', full: true },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  {
    table: 'announcements',
    label: 'Announcements',
    titleKey: 'title',
    group: 'publishing',
    slugFrom: 'title',
    fields: [
      { key: 'title', label: 'Notice title', type: 'bi', required: true },
      { key: 'category', label: 'Category', type: 'bi' },
      { key: 'summary', label: 'Summary', type: 'biText', full: true },
      { key: 'verified_date', label: 'Verified on', type: 'date' },
      { key: 'link', label: 'Link', type: 'text', full: true },
      { key: 'pinned', label: 'Pin to top of the notice band', type: 'bool' },
      { key: 'sort_order', label: 'Order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
];

type SectionKey = 'overview' | 'live' | ContentTable;

const GROUPS: Array<{ id: 'operations' | 'content' | 'publishing'; label: string }> = [
  { id: 'operations', label: 'Daily operations' },
  { id: 'content', label: 'Temple content' },
  { id: 'publishing', label: 'Publishing' },
];

const SECTION_ICONS: Record<string, React.ElementType> = {
  overview: LayoutDashboard,
  temple_timings: Clock3,
  festivals: CalendarDays,
  sevas: IndianRupee,
  halls_tariffs: Building2,
  gallery_items: Images,
  page_content: FileText,
  announcements: BellPlus,
};

function emptyDraft(resource: ResourceDef): Record<string, unknown> {
  const draft: Record<string, unknown> = { published: true, sort_order: 0 };
  resource.fields.forEach((field) => {
    if (field.type === 'bi' || field.type === 'biText') draft[field.key] = { en: '', te: '' };
    if (field.type === 'bool') draft[field.key] = field.key === 'published';
    if (field.type === 'number') draft[field.key] = 0;
    if (field.type === 'select' && field.options?.length) draft[field.key] = field.options[0];
  });
  return draft;
}

function rowTitle(resource: ResourceDef, row: Record<string, unknown>): string {
  const value = row[resource.titleKey];
  if (value && typeof value === 'object') {
    const bi = readBi(value);
    return bi.en || bi.te || '(untitled)';
  }
  return String(value ?? '(untitled)');
}

function rowMeta(resource: ResourceDef, row: Record<string, unknown>): string {
  const bits: string[] = [];
  if (resource.table === 'temple_timings') bits.push(String(row.time_label ?? ''));
  if (resource.table === 'halls_tariffs') {
    bits.push(String(row.category ?? ''));
    if (row.rooms) bits.push(`${row.rooms} rooms`);
    bits.push(`₹${Number(row.rent_rs ?? 0).toLocaleString('en-IN')}`);
  }
  if (resource.table === 'sevas' && row.price_rs) {
    bits.push(`from ₹${Number(row.price_rs).toLocaleString('en-IN')}`);
  }
  if (resource.table === 'festivals' && row.starts_on) {
    bits.push(`${row.starts_on}${row.ends_on ? ` → ${row.ends_on}` : ''}`);
  }
  if (resource.table === 'announcements' && row.verified_date) bits.push(`verified ${row.verified_date}`);
  if (resource.table === 'page_content') bits.push(`${row.page} / ${row.block_key}`);
  if (resource.table === 'gallery_items') bits.push(String(row.category ?? ''));
  return bits.filter(Boolean).join(' · ');
}

/* ------------------------------------------------------------------ */
/* Field inputs                                                        */
/* ------------------------------------------------------------------ */

const inputClass =
  'w-full px-3 py-2 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14] focus:outline-none focus:border-[#F5A623]';

const BiField: React.FC<{
  label: string;
  value: unknown;
  onChange: (value: { en: string; te: string; hi?: string }) => void;
  multiline?: boolean;
}> = ({ label, value, onChange, multiline }) => {
  const bi = readBi(value);
  return (
    <div>
      <label className="block text-xs font-semibold text-[#2E0B14] mb-1">{label}</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {(['en', 'te'] as const).map((lang) => (
          <div key={lang}>
            <span className="block text-[10px] uppercase tracking-widest text-[#2E0B14]/60 mb-0.5">
              {lang === 'en' ? 'English' : 'తెలుగు'}
            </span>
            {multiline ? (
              <textarea
                rows={3}
                value={bi[lang]}
                onChange={(e) => onChange({ ...bi, [lang]: e.target.value })}
                className={`${inputClass} ${lang === 'te' ? 'font-telugu' : ''}`}
              />
            ) : (
              <input
                type="text"
                value={bi[lang]}
                onChange={(e) => onChange({ ...bi, [lang]: e.target.value })}
                className={`${inputClass} ${lang === 'te' ? 'font-telugu' : ''}`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Field: React.FC<{
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
}> = ({ field, value, onChange }) => {
  if (field.type === 'bi' || field.type === 'biText') {
    return (
      <BiField
        label={field.label + (field.required ? ' *' : '')}
        value={value}
        onChange={onChange}
        multiline={field.type === 'biText'}
      />
    );
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-[#2E0B14] mb-1">
        {field.label}
        {field.required ? ' *' : ''}
      </label>
      {field.type === 'bool' ? (
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
            value
              ? 'bg-[#2E0B14] text-[#F5A623] border-[#2E0B14]'
              : 'bg-[#FBF7F0] text-[#2E0B14]/70 border-[#2E0B14]/25'
          }`}
        >
          {value ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {value ? 'Yes' : 'No'}
        </button>
      ) : field.type === 'select' ? (
        <select value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} className={inputClass}>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === 'number' ? (
        <input
          type="number"
          value={Number(value ?? 0)}
          onChange={(e) => onChange(Number(e.target.value))}
          className={inputClass}
        />
      ) : field.type === 'date' ? (
        <input
          type="date"
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value || null)}
          className={inputClass}
        />
      ) : field.type === 'textArea' ? (
        <textarea
          rows={3}
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      ) : (
        <input
          type="text"
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {field.hint && <p className="mt-1 text-[11px] text-[#2E0B14]/60">{field.hint}</p>}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Resource panel                                                      */
/* ------------------------------------------------------------------ */

const ResourcePanel: React.FC<{
  resource: ResourceDef;
  onCountChange: (table: ContentTable, count: number) => void;
}> = ({ resource, onCountChange }) => {
  const [rows, setRows] = useState<ContentRow[]>([]);
  const [draft, setDraft] = useState<Record<string, unknown> | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const data = await listAll<ContentRow>(resource.table);
      setRows(data);
      onCountChange(resource.table, data.length);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }, [resource.table, onCountChange]);

  useEffect(() => {
    setDraft(null);
    setMessage('');
    void load();
  }, [load]);

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    setError('');
    try {
      const payload: Record<string, unknown> = { ...draft };
      if (resource.slugFrom && !payload.slug) {
        const source = payload[resource.slugFrom];
        const text =
          source && typeof source === 'object'
            ? readBi(source).en || readBi(source).te
            : String(source ?? '');
        payload.slug = `${slugify(text) || resource.table}-${Math.random().toString(36).slice(2, 6)}`;
      }
      await saveRow(resource.table, payload);
      setMessage('Saved. Changes are live for pilgrims immediately.');
      setDraft(null);
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const togglePublished = async (row: ContentRow) => {
    setBusy(true);
    try {
      await setPublished(resource.table, row.id, !row.published);
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row: ContentRow) => {
    if (!window.confirm(`Delete "${rowTitle(resource, row)}"? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await deleteRow(resource.table, row.id);
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">{resource.label}</h2>
          <p className="text-xs text-[#2E0B14]/70">
            {rows.length} {rows.length === 1 ? 'row' : 'rows'} · {rows.filter((r) => r.published).length} published
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#2E0B14]/25 text-xs font-semibold text-[#2E0B14] hover:border-[#F5A623] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
            Reload
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(emptyDraft(resource));
              setMessage('');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2E0B14] text-[#F5A623] text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New row
          </button>
        </div>
      </div>

      {message && (
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14]">
          <CheckCircle2 className="w-4 h-4 text-[#F5A623]" /> {message}
        </p>
      )}
      {error && <p className="text-xs font-semibold text-[#7a1020]">Could not save: {error}</p>}

      {draft && (
        <div className="heritage-card p-5 space-y-4 border-[#F5A623]/60">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#2E0B14]">
              {draft.id ? 'Edit row' : 'New row'}
            </h3>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="text-xs font-semibold text-[#2E0B14]/70 hover:text-[#2E0B14] cursor-pointer"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resource.fields.map((field) => (
              <div key={field.key} className={field.full ? 'md:col-span-2' : ''}>
                <Field
                  field={field}
                  value={draft[field.key]}
                  onChange={(value) => setDraft({ ...draft, [field.key]: value })}
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => void save()}
            disabled={busy}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F5A623] text-[#2E0B14] text-xs font-semibold disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {draft.id ? 'Save changes' : 'Create row'}
          </button>
        </div>
      )}

      <div className="space-y-2">
        {rows.length === 0 && !busy && (
          <p className="text-xs text-[#2E0B14]/70 heritage-card p-5">
            Nothing here yet. Use “New row”, or import the content the site already ships with from the Overview tab.
          </p>
        )}
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-[#2E0B14] truncate">{rowTitle(resource, row)}</h3>
                {!row.published && (
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#2E0B14]/70 bg-[#2E0B14]/10 px-2 py-0.5 rounded-full">
                    Draft
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#2E0B14]/65 truncate">{rowMeta(resource, row)}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void togglePublished(row)}
                className="px-3 py-1.5 rounded-full border border-[#2E0B14]/25 text-[11px] font-semibold text-[#2E0B14] hover:border-[#F5A623] cursor-pointer"
              >
                {row.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={() => setDraft({ ...row })}
                className="px-3 py-1.5 rounded-full border border-[#2E0B14]/25 text-[11px] font-semibold text-[#2E0B14] hover:border-[#F5A623] cursor-pointer"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => void remove(row)}
                aria-label={`Delete ${rowTitle(resource, row)}`}
                className="p-2 text-[#2E0B14]/55 hover:text-[#7a1020] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Live status                                                         */
/* ------------------------------------------------------------------ */

const LiveStatusPanel: React.FC = () => {
  const [status, setStatus] = useState<SiteStatus | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getSiteStatus()
      .then(setStatus)
      .catch((err: Error) => setError(err.message));
  }, []);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!status) return;
    setSaving(true);
    setError('');
    try {
      await saveSiteStatus({
        queue_wait: status.queue_wait,
        darshan_status: status.darshan_status,
        vratham_next_batch: status.vratham_next_batch,
        updated_by: 'Admin portal',
      });
      const fresh = await getSiteStatus();
      setStatus(fresh);
      setMessage('Live status updated. The header chip and Darshan page pick it up on the next load.');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (!status) {
    return <p className="text-xs text-[#2E0B14]/70">{error || 'Loading live status…'}</p>;
  }

  return (
    <form onSubmit={save} className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">Live darshan status</h2>
        <p className="text-xs text-[#2E0B14]/70">
          Last saved {new Date(status.updated_at).toLocaleString('en-IN')} by {status.updated_by}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Darshan status</label>
          <select
            value={status.darshan_status}
            onChange={(e) => setStatus({ ...status, darshan_status: e.target.value })}
            className={inputClass}
          >
            <option value="Open · Normal Flow">Open · Normal Flow</option>
            <option value="Open · Moderate Rush">Open · Moderate Rush</option>
            <option value="Open · Festival Peak">Open · Festival Peak</option>
            <option value="Break (Dhoopa Deepa)">Break (Dhoopa Deepa)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Free darshan queue wait</label>
          <input
            type="text"
            value={status.queue_wait}
            onChange={(e) => setStatus({ ...status, queue_wait: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#2E0B14] mb-1">Vratham next batch</label>
          <input
            type="text"
            value={status.vratham_next_batch}
            onChange={(e) => setStatus({ ...status, vratham_next_batch: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>
      {message && (
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14]">
          <CheckCircle2 className="w-4 h-4 text-[#F5A623]" /> {message}
        </p>
      )}
      {error && <p className="text-xs font-semibold text-[#7a1020]">{error}</p>}
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2E0B14] text-[#F5A623] text-xs font-semibold disabled:opacity-60 cursor-pointer"
      >
        <Save className="w-3.5 h-3.5" />
        {saving ? 'Saving…' : 'Save live status'}
      </button>
    </form>
  );
};

/* ------------------------------------------------------------------ */
/* Overview                                                            */
/* ------------------------------------------------------------------ */

const OverviewPanel: React.FC<{
  counts: Partial<Record<ContentTable, number>>;
  onSeeded: () => void;
}> = ({ counts, onSeeded }) => {
  const [importing, setImporting] = useState(false);
  const [report, setReport] = useState<string[]>([]);
  const builtIn = useMemo(() => builtInRowCounts(), []);
  const totalRows = Object.values(counts).reduce((sum, value) => sum + (value ?? 0), 0);

  const runImport = async () => {
    setImporting(true);
    setReport([]);
    try {
      const result = await seedFromBuiltInContent();
      setReport(
        result.map((item) =>
          item.error
            ? `${item.table}: failed — ${item.error}`
            : `${item.table}: ${item.inserted} rows imported`,
        ),
      );
      onSeeded();
    } catch (err) {
      setReport([`Import failed — ${(err as Error).message}`]);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">Overview</h2>
        <p className="text-xs text-[#2E0B14]/70">
          One database behind the site. Published rows are what pilgrims see; drafts stay here.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {RESOURCES.map((resource) => (
          <div key={resource.table} className="p-4 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/20">
            <p className="text-[11px] uppercase tracking-widest text-[#2E0B14]/60">{resource.label}</p>
            <p className="font-display text-2xl font-semibold text-[#2E0B14]">{counts[resource.table] ?? '–'}</p>
          </div>
        ))}
      </div>

      {totalRows === 0 && (
        <div className="heritage-card p-5 space-y-3 border-[#F5A623]/60">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#F5A623]" />
            <h3 className="font-display text-lg font-semibold text-[#2E0B14]">Import the site's current content</h3>
          </div>
          <p className="text-xs text-[#2E0B14]/75">
            The database is empty. This copies the timings, festivals, sevas, tariff, gallery and notices the site
            already ships with into the tables, so you can edit them here instead of in code. It never overwrites rows
            that already exist.
          </p>
          <ul className="text-[11px] text-[#2E0B14]/70 grid grid-cols-2 gap-1">
            {Object.entries(builtIn).map(([table, count]) => (
              <li key={table}>
                {table}: {count}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => void runImport()}
            disabled={importing}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E0B14] text-[#F5A623] text-xs font-semibold disabled:opacity-60 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            {importing ? 'Importing…' : 'Import built-in content'}
          </button>
          {report.length > 0 && (
            <ul className="text-[11px] text-[#2E0B14]/80 space-y-0.5">
              {report.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="heritage-card p-5 text-xs text-[#2E0B14]/75 space-y-1.5">
        <p>
          <strong className="text-[#2E0B14]">Who can change what:</strong> only signed-in admin accounts can write.
          Visitors read published rows only, enforced by row level security in Postgres.
        </p>
        <p>
          <strong className="text-[#2E0B14]">Photos:</strong> the gallery stores image paths or URLs. Uploads go to the
          site's own /images folder for now.
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export const AdminPortalPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [linkSent, setLinkSent] = useState('');
  const [section, setSection] = useState<SectionKey>('overview');
  const [counts, setCounts] = useState<Partial<Record<ContentTable, number>>>({});
  const [countsVersion, setCountsVersion] = useState(0);

  const onCountChange = useCallback((table: ContentTable, count: number) => {
    setCounts((prev) => (prev[table] === count ? prev : { ...prev, [table]: count }));
  }, []);

  const loadCounts = useCallback(async () => {
    const entries = await Promise.all(
      RESOURCES.map(async (resource) => [resource.table, await countRows(resource.table)] as const),
    );
    setCounts(Object.fromEntries(entries) as Partial<Record<ContentTable, number>>);
  }, []);

  useEffect(() => {
    if (!sessionEmail) return;
    void loadCounts();
  }, [sessionEmail, countsVersion, loadCounts]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user.email ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user.email ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setSigningIn(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setAuthError(error.message);
    setSigningIn(false);
  };

  const sendSignInLink = async () => {
    if (!email.trim()) {
      setAuthError('Enter the admin email first.');
      return;
    }
    setAuthError('');
    setLinkSent('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    if (error) setAuthError(error.message);
    else setLinkSent('Sign-in link sent. Open it on this device to finish signing in.');
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setSessionEmail(null);
    setSection('overview');
  };

  const activeResource = RESOURCES.find((resource) => resource.table === section);
  const reloadCounts = () => setCountsVersion((value) => value + 1);

  const nav = (
    <nav aria-label="Admin sections" className="space-y-4">
      <button
        type="button"
        onClick={() => setSection('overview')}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left cursor-pointer ${
          section === 'overview' ? 'bg-[#2E0B14] text-[#F5A623]' : 'text-[#2E0B14] hover:bg-[#2E0B14]/8'
        }`}
      >
        <LayoutDashboard className="w-4 h-4" />
        Overview
      </button>
      <button
        type="button"
        onClick={() => setSection('live')}
        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left cursor-pointer ${
          section === 'live' ? 'bg-[#2E0B14] text-[#F5A623]' : 'text-[#2E0B14] hover:bg-[#2E0B14]/8'
        }`}
      >
        <CalendarClock className="w-4 h-4" />
        Live darshan status
      </button>
      {GROUPS.map((group) => (
        <div key={group.id}>
          <p className="px-3 mb-1 text-[10px] uppercase tracking-widest text-[#2E0B14]/50">{group.label}</p>
          <div className="space-y-0.5">
            {RESOURCES.filter((resource) => resource.group === group.id).map((resource) => {
              const Icon = SECTION_ICONS[resource.table] ?? FileText;
              const active = section === resource.table;
              return (
                <button
                  key={resource.table}
                  type="button"
                  onClick={() => setSection(resource.table)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left cursor-pointer ${
                    active ? 'bg-[#2E0B14] text-[#F5A623]' : 'text-[#2E0B14] hover:bg-[#2E0B14]/8'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {resource.label}
                  </span>
                  <span className={active ? 'text-[#F5A623]/80' : 'text-[#2E0B14]/45'}>
                    {counts[resource.table] ?? ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'DEVASTHANAM CONTENT ADMIN', te: 'దేవస్థానం కంటెంట్ అడ్మిన్' }}
        title={{ en: 'Publish the site from one place', te: 'ఒకే చోట నుండి సైట్ నిర్వహణ' }}
        subtitle={{
          en: 'Timings, festivals, sevas, tariffs, gallery and notices, stored in the temple database instead of the code.',
          te: 'దర్శన సమయాలు, ఉత్సవాలు, సేవలు, అద్దెలు, ఫోటోలు మరియు ప్రకటనలు ఇక్కడే నిర్వహించండి.',
        }}
        breadcrumb={{ en: 'Admin', te: 'అడ్మిన్' }}
        image="/images/official/darshan2.webp"
      />

      <section className="py-12 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!sessionEmail ? (
            <div className="max-w-md mx-auto heritage-card p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-[#2E0B14] text-[#F5A623]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">Admin sign-in</h2>
                  <p className="text-xs text-[#2E0B14]/75">Only the temple admin account can publish. There are no default logins: access needs an account created in the temple's Supabase project.</p>
                </div>
              </div>
              <form onSubmit={signIn} className="space-y-4">
                <div>
                  <label htmlFor="admin-email" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="admin-password" className="block text-xs font-semibold text-[#2E0B14] mb-1">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FBF7F0] border border-[#2E0B14]/25 text-sm text-[#2E0B14]"
                    required
                  />
                </div>
                {authError && <p className="text-xs font-semibold text-[#7a1020]">{authError}</p>}
                {linkSent && <p className="text-xs font-semibold text-[#2E0B14]">{linkSent}</p>}
                <button
                  type="submit"
                  disabled={signingIn}
                  className="w-full py-3 rounded-full bg-[#2E0B14] hover:bg-[#2E0B14]/90 text-[#F5A623] font-semibold text-sm border border-[#F5A623]/50 disabled:opacity-60 cursor-pointer"
                >
                  {signingIn ? 'Signing in…' : 'Sign in'}
                </button>
                <button
                  type="button"
                  onClick={() => void sendSignInLink()}
                  className="w-full py-2.5 rounded-full border border-[#2E0B14]/30 text-[#2E0B14] text-xs font-semibold hover:border-[#F5A623] cursor-pointer"
                >
                  Email me a sign-in link instead
                </button>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <aside className="lg:col-span-3 space-y-4">
                <div className="heritage-card p-4 space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-[#2E0B14]/50">Signed in</p>
                  <p className="text-xs font-semibold text-[#2E0B14] break-all">{sessionEmail}</p>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2E0B14]/75 hover:text-[#2E0B14] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                </div>
                {nav}
              </aside>

              <div className="lg:col-span-9">
                <div className="heritage-card p-5 sm:p-7">
                  {section === 'overview' ? (
                    <OverviewPanel
                      counts={counts}
                      onSeeded={() => {
                        setCounts({});
                        reloadCounts();
                      }}
                    />
                  ) : section === 'live' ? (
                    <LiveStatusPanel />
                  ) : activeResource ? (
                    <ResourcePanel
                      key={`${section}-${countsVersion}`}
                      resource={activeResource}
                      onCountChange={onCountChange}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
