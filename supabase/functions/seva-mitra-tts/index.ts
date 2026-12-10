// Seva Mitra voice output: three engines with automatic fail-through.
//
//   1. IndicF5 on a private Hugging Face Space (ZeroGPU). The best voice: it
//      clones a Telugu reference speaker. Free, but a shared GPU queue, so it
//      can be slow or busy.
//   2. indic-tiny-tts-telugu on the same Space's CPU endpoint. 22.5M, female or
//      male voice, no reference clip, no GPU quota. Plainer, but immediate.
//   3. Google Translate's keyless speech endpoint. Last resort so the widget is
//      never silent.
//
// Every clip is cached in Supabase Storage, keyed by engine, voice and text, so
// a repeated line never touches a model again. The response says which engine
// produced the clip.
//
// Secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (platform-provided),
// HF_TOKEN (read access to the Space), optional HF_SPACE.

const BUCKET = 'mitra-tts';
const MAX_CHARS = 600;
const HF_SPACE = Deno.env.get('HF_SPACE') ?? 'dwivedula/annavaram-seva-mitra-tts';

const VOICES = {
  te: ['te-IN-ShrutiNeural', 'te-IN-MohanNeural'],
  en: ['en-IN-NeerjaNeural', 'en-IN-PrabhatNeural'],
} as const;

const ALLOWED_ORIGINS = [
  'https://samrudh2006.github.io',
  'http://localhost:8099',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

type Engine = 'indicf5' | 'tiny-telugu' | 'google-tts';

const ENGINE_TIMEOUT_MS: Record<Engine, number> = {
  indicf5: 25000,
  'tiny-telugu': 15000,
  'google-tts': 12000,
};

function cors(origin: string | null): Record<string, string> {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

/**
 * Simple per-IP throttle. Supabase runs several isolates, so this is a floor,
 * not a wall: it stops one client hammering a warm instance. The limit is far
 * above what a real visitor does (a question every few seconds at most).
 */
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 30;
const rateHits = new Map<string, number[]>();

function rateLimited(req: Request): boolean {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (rateHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  rateHits.set(ip, recent);
  if (rateHits.size > 5000) rateHits.clear();
  return recent.length > RATE_LIMIT;
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  });
}

function withTimeout<T>(work: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(label)), ms);
    work.then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); },
    );
  });
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Split text into chunks a keyless endpoint will accept. */
function chunkText(text: string, size = 170): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  const out: string[] = [];
  let rest = clean;
  while (rest.length > size) {
    let cut = rest.lastIndexOf(' ', size);
    if (cut < size * 0.5) cut = size;
    out.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) out.push(rest);
  return out;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}

/**
 * Calls a Gradio endpoint on the Space and returns the generated audio.
 * Gradio's protocol is two requests: POST returns an event id, GET on that id
 * streams server-sent events, and the final data line carries the file path.
 */
async function gradioSpeak(apiName: string, data: unknown[], token: string): Promise<Uint8Array> {
  const base = `https://${HF_SPACE.replace('/', '-').replace(/_/g, '-').toLowerCase()}.hf.space`;
  const auth = { Authorization: `Bearer ${token}` };

  const start = await fetch(`${base}/gradio_api/call/${apiName}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth },
    body: JSON.stringify({ data }),
  });
  if (!start.ok) throw new Error(`space_${apiName}_start_${start.status}`);
  const { event_id: eventId } = (await start.json()) as { event_id?: string };
  if (!eventId) throw new Error(`space_${apiName}_no_event`);

  const stream = await fetch(`${base}/gradio_api/call/${apiName}/${eventId}`, { headers: auth });
  if (!stream.ok) throw new Error(`space_${apiName}_stream_${stream.status}`);
  const body = await stream.text();

  // The last "data: [...]" line carries the result; an "error" line means failure.
  let payload: unknown = null;
  for (const line of body.split('\n')) {
    if (!line.startsWith('data:')) continue;
    const raw = line.slice(5).trim();
    if (!raw) continue;
    try {
      payload = JSON.parse(raw);
    } catch {
      /* keep the last parseable line */
    }
  }
  if (!payload) throw new Error(`space_${apiName}_no_data`);

  const first = Array.isArray(payload) ? payload[0] : payload;
  const path =
    typeof first === 'string'
      ? first
      : first && typeof first === 'object'
        ? ((first as { path?: string; url?: string }).path ?? (first as { url?: string }).url)
        : undefined;
  if (!path) throw new Error(`space_${apiName}_no_file`);

  const fileUrl = path.startsWith('http') ? path : `${base}/gradio_api/file=${path}`;
  const file = await fetch(fileUrl, { headers: auth });
  if (!file.ok) throw new Error(`space_${apiName}_file_${file.status}`);
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.length < 800) throw new Error(`space_${apiName}_empty`);
  return bytes;
}

/** Layer 3: plain HTTPS, no key, plainer voice. */
async function googleSpeak(text: string, lang: string): Promise<Uint8Array> {
  const parts: Uint8Array[] = [];
  for (const piece of chunkText(text)) {
    const url =
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&ttsspeed=0.92' +
      `&tl=${lang === 'te' ? 'te' : 'en-IN'}&q=${encodeURIComponent(piece)}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
    });
    if (!res.ok) throw new Error(`gtts_http_${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length < 400) throw new Error('gtts_empty');
    parts.push(bytes);
  }
  return concat(parts);
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  const headers = cors(origin);

  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, headers);
  if (rateLimited(req)) {
    return json({ error: 'rate_limited', message: 'Too many requests. Please wait a moment.' }, 429, headers);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const hfToken = Deno.env.get('HF_TOKEN');
  if (!supabaseUrl || !serviceKey) return json({ error: 'not_configured' }, 503, headers);

  let payload: { text?: string; lang?: string; voice?: string; allowGoogle?: boolean; warm?: boolean };
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'bad_json' }, 400, headers);
  }

  const text = (payload.text ?? '').toString().trim().slice(0, MAX_CHARS);
  if (text.length < 2) return json({ error: 'empty_text' }, 400, headers);

  const lang = payload.lang === 'te' || payload.lang === 'tenglish' ? 'te' : 'en';
  const requested = (payload.voice ?? '').toString();
  const voice = (VOICES[lang] as readonly string[]).includes(requested) ? requested : VOICES[lang][0];

  // Order matters: open-source voices first, then the device's own voice (the
  // widget does that itself), and only last the keyless Google endpoint. The
  // widget asks for the open-source layers alone first, so it can try the
  // device voice before anything keyed.
  const allowGoogle = payload.allowGoogle !== false;
  // IndicF5 costs about a minute of GPU per line and the free quota is five
  // minutes a day, so a live visitor never waits on it: its cached clips are
  // served when they exist, and otherwise we go straight to the CPU voice.
  // A warm run (cron or an admin click) may generate it and fill the cache.
  const warm = payload.warm === true;
  const openSource: Engine[] = lang === 'te' && hfToken ? ['indicf5', 'tiny-telugu'] : [];
  const chain: Engine[] = allowGoogle ? [...openSource, 'google-tts'] : openSource;
  if (!chain.length) return json({ error: 'no_engine', voice }, 502, headers);
  const cachedOnly: Record<Engine, boolean> = {
    indicf5: !warm,
    'tiny-telugu': false,
    'google-tts': false,
  };

  const attempts: { engine: Engine; error: string }[] = [];

  for (const engine of chain) {
    const key = (await sha256Hex(`${engine}|${voice}|${text}`)).slice(0, 40);
    const objectPath = `${engine}/${lang}/${key}.mp3`;
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/${BUCKET}/${objectPath}`;

    // Cache first: a repeat line never touches a model.
    try {
      const head = await fetch(publicUrl, { method: 'HEAD' });
      if (head.ok) return json({ url: publicUrl, voice, engine, cached: true }, 200, headers);
    } catch {
      /* a failed HEAD is not a reason to skip the engine */
    }

    if (cachedOnly[engine]) {
      attempts.push({ engine, error: 'not_cached' });
      continue;
    }

    try {
      const audio = await withTimeout(
        (async () => {
          if (engine === 'indicf5') {
            const token = hfToken as string;
            return await gradioSpeak('tts', [text, null, null], token);
          }
          if (engine === 'tiny-telugu') {
            const gender = voice.includes('Mohan') || voice.includes('Prabhat') ? 'male' : 'female';
            return await gradioSpeak('tts_fast', [text, gender], hfToken as string);
          }
          return await googleSpeak(text, lang);
        })(),
        ENGINE_TIMEOUT_MS[engine],
        `${engine}_timeout`,
      );

      const upload = await fetch(`${supabaseUrl}/storage/v1/object/${BUCKET}/${objectPath}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${serviceKey}`,
          apikey: serviceKey,
          'Content-Type': 'audio/mpeg',
          'x-upsert': 'true',
          'cache-control': 'public, max-age=31536000, immutable',
        },
        body: audio,
      });
      if (!upload.ok) {
        attempts.push({ engine, error: `storage_${upload.status}` });
        continue;
      }
      return json({ url: publicUrl, voice, engine, cached: false, attempts }, 200, headers);
    } catch (err) {
      attempts.push({ engine, error: String(err).slice(0, 120) });
      console.error('tts_layer_failed', engine, String(err).slice(0, 160));
    }
  }

  return json({ error: 'tts_unavailable', voice, attempts }, 502, headers);
});
