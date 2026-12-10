import { supabase } from './supabase';

/** Bilingual text as stored in the database: { en, te }. */
export interface Bi {
  en: string;
  te: string;
}

export type ContentTable =
  | 'temple_timings'
  | 'festivals'
  | 'sevas'
  | 'halls_tariffs'
  | 'gallery_items'
  | 'announcements'
  | 'page_content'
  | 'mitra_knowledge';

export interface ContentRow {
  id: string;
  slug?: string;
  page?: string;
  block_key?: string;
  published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface SiteStatus {
  id: number;
  queue_wait: string;
  darshan_status: string;
  vratham_next_batch: string;
  updated_by: string;
  updated_at: string;
}

/** Reads the published rows of a table. Used by the public site. */
export async function listPublished<T>(table: ContentTable, orderBy = 'sort_order'): Promise<T[]> {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .eq('published', true)
    .order(orderBy, { ascending: true });
  if (error) throw error;
  return (data ?? []) as T[];
}

/** Reads every row, published or not. Used by the admin portal. */
export async function listAll<T>(table: ContentTable): Promise<T[]> {
  const { data, error } = await supabase
    .from(table)
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as T[];
}

export async function saveRow(table: ContentTable, row: Record<string, unknown>): Promise<ContentRow> {
  const payload = { ...row };
  if (!payload.id) delete payload.id;
  const { data, error } = await supabase.from(table).upsert(payload).select().single();
  if (error) throw error;
  return data as ContentRow;
}

export async function setPublished(table: ContentTable, id: string, published: boolean): Promise<void> {
  const { error } = await supabase.from(table).update({ published }).eq('id', id);
  if (error) throw error;
}

export async function deleteRow(table: ContentTable, id: string): Promise<void> {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
}

export async function getSiteStatus(): Promise<SiteStatus | null> {
  const { data, error } = await supabase.from('site_status').select('*').eq('id', 1).maybeSingle();
  if (error) throw error;
  return (data as SiteStatus) ?? null;
}

export async function saveSiteStatus(status: Partial<SiteStatus>): Promise<void> {
  const { error } = await supabase
    .from('site_status')
    .update({ ...status, updated_at: new Date().toISOString() })
    .eq('id', 1);
  if (error) throw error;
}

export async function countRows(table: ContentTable): Promise<number> {
  const { count, error } = await supabase.from(table).select('id', { count: 'exact', head: true });
  if (error) throw error;
  return count ?? 0;
}

/** Empty helper used by the editor for a fresh bilingual field. */
export const emptyBi = (): Bi => ({ en: '', te: '' });

export function readBi(value: unknown): Bi {
  if (value && typeof value === 'object') {
    const v = value as Record<string, unknown>;
    return { en: String(v.en ?? ''), te: String(v.te ?? '') };
  }
  return { en: '', te: '' };
}
