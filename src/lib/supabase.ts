import { createClient } from '@supabase/supabase-js';

/**
 * Supabase project: annavaram-devasthanam (Mumbai / ap-south-1).
 *
 * The publishable key is meant to be public: it only ever reaches rows that the
 * row level security policies allow, which for this project means "published
 * rows" for anonymous visitors and nothing else. Never put the secret key here.
 */
const FALLBACK_URL = 'https://utnrogbxyndihnodszzt.supabase.co';
const FALLBACK_KEY = 'sb_publishable_tUyvRtJpH-pTQMbObegYrQ_-93nuq1V';

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || FALLBACK_URL;
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || FALLBACK_KEY;

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

export const supabaseProjectUrl = url;
