// Seva Mitra — grounded pilgrim assistant for the Annavaram devotee site.
//
// Two layers, and the difference is visible to the pilgrim:
//   1. Temple questions (annavaram, darshan, sevas, rooms, paatasala, ...) are
//      answered ONLY from the Devasthanam knowledge base in Supabase. The open
//      web is never consulted for them, so an out-of-date blog cannot override
//      an official rate.
//   2. Everything else may use a web search, and the answer names its sources.
//
// Secrets live here, never in the browser: TAVILY_API_KEY, and any of the
// model keys below. Supabase provides SUPABASE_URL / SUPABASE_ANON_KEY.
//
// Models are a chain, not a single provider: Groq, Cerebras, NVIDIA NIM,
// OpenRouter and Together (all OpenAI-compatible) are tried in that order,
// then Google AI Studio last. Only the keys that exist are used, and the
// first real answer wins, so one provider running dry never takes the
// assistant down.

const GEMINI_MODEL = 'gemini-3.5-flash';
const TAVILY_URL = 'https://api.tavily.com/search';

const MAX_QUERY_CHARS = 400;
// Reasoning models spend part of this budget on hidden reasoning tokens before
// they write the reply. 340 cut answers off mid-sentence on gpt-oss-120b, so
// the cap covers reasoning plus a complete answer.
const MAX_OUTPUT_TOKENS = 1024;
const WINDOW_MS = 60 * 60 * 1000;
const SESSION_LIMIT = 20;
const IP_LIMIT = 45;
const KB_MIN_SCORE = 0.05;
// A question this close to a verified fact is answered straight from the fact,
// with no model call at all. That keeps the common pilgrim questions free and
// instant, and leaves the provider chain for what it is actually good at.
const KB_CURATED_SCORE = 0.72;

const ALLOWED_ORIGINS = [
  'https://samrudh2006.github.io',
  'http://localhost:8099',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

/** Questions about the temple itself: answered from the knowledge base only. */
const TEMPLE_TOPIC =
  /annavaram|devasthanam|devasthanam|temple|darshan|seva|vratham|vratam|prasadam|annadanam|kalyanam|suprabhata|abhishekam|yantralayam|ratnagiri|pampa|patashala|paatasala|smartha|agama|choultry|cottage|room|stay|dress|festival|utsavam|hundi|archaka|purohit|gopuram|garbhalaya|tonsure|kesakandana|locker|parking/i;

/**
 * The knowledge base is indexed in English, so Telugu and Telugu-in-English
 * questions are widened with the English terms for the same topic before they
 * are matched. Only topic words are added; nothing here is an answer.
 * Stems, not whole words, so common Telugu endings still match.
 */
const TOPIC_TERMS: Array<[RegExp, string]> = [
  [/దర్శన|దర్శనం|darshan|dharshan|darsan/i, 'darshan timings hours queue'],
  [/సమయ|టైమ్|samay|timing|time/i, 'timings hours'],
  [/వ్రత|vratha?m?|vratam|vrutham/i, 'vratham vratam rates seva'],
  [/ధర|రేటు|రుసుము|charges?|rates?|price|cost|fee|dharalu|dhara/i, 'rates price tariff'],
  [/వసతి|గది|గదులు|రూమ్|rooms?|vasati|vasathi|gadi|accommodation|cottage|lodg/i, 'rooms stay accommodation room rates tariff booking'],
  [/చేరుక|రవాణా|బస్సు|రైలు|విమాన|ప్రయాణ|reach|travel|route|bus|train|rail|station|airport|yela|ela cher/i, 'how to reach travel road rail bus air'],
  [/వీల్\u200cచైర్|వీల్ చైర్|వీల్చైర్|వికలాంగ|వృద్ధ|పెద్దవార|wheel ?chair|elderly|disabled|handicap|peddavari/i, 'wheelchair access elderly disabled'],
  [/ఉత్సవ|పండుగ|కళ్యాణ|కల్యాణ|utsav|festival|pandug|kalyanam/i, 'festivals calendar kalyanam'],
  [/ప్రసాద|prasad/i, 'prasadam'],
  [/అన్నదాన|annadan|annadanam/i, 'annadanam free meals'],
  [/పాఠశాల|స్మార్త|patasala|pathasala|paatasala|school/i, 'paatasala school'],
  [/ఆసుపత్రి|ఆస్పత్రి|వైద్య|డాక్టర్|hospital|doctor|dispensary|medical/i, 'dispensary hospital doctor'],
  [/ఫోన్|సంప్రదించ|నంబర్|నెంబర్|phone|contact|number|helpline|call/i, 'contact phone numbers helpline'],
  [/చరిత్ర|స్థల పురాణ|history|charitra|sthala/i, 'history name legend ratnagiri'],
  [/దుస్తులు|డ్రెస్|వస్త్ర|dress|clothes|wear/i, 'dress code what not to wear'],
  [/పార్కింగ్|parking/i, 'parking'],
  [/లాకర్|locker|cloak|bags?|luggage|baggage|suitcase/i, 'lockers luggage bag'],
  [/నియమ|rules?|niyam/i, 'rules conduct'],
  [/అన్నవరం|annavaram/i, 'annavaram'],
];

function expandQuery(q: string): string {
  const extra = new Set<string>();
  for (const [re, terms] of TOPIC_TERMS) {
    if (re.test(q)) terms.split(' ').forEach((t) => extra.add(t));
  }
  return extra.size ? `${q} ${[...extra].join(' ')}` : q;
}

/** When a question names one of these topics, the fact that answers it directly comes first. */
const PREFERRED: Array<[RegExp, string]> = [
  [/(దర్శన|darshan|dharshan|darsan)[\s\S]*(సమయ|timing|time|hours|samay)|(సమయ|timing|samay)[\s\S]*(దర్శన|darshan)/i, 'darshan-timings-detail'],
  [/(వ్రత|vratha?m)[\s\S]*(ధర|rate|price|cost|charge)|(ధర|rate|price|cost)[\s\S]*(వ్రత|vratha?m)/i, 'seva-rate-list'],
  [/వసతి|గది|rooms?\b|accommodation|vasati/i, 'stay-room-rates'],
];

function prefer(query: string, facts: Fact[]): Fact[] {
  for (const [re, slug] of PREFERRED) {
    if (!re.test(query)) continue;
    const i = facts.findIndex((f) => f.slug === slug);
    if (i > 0) return [facts[i], ...facts.slice(0, i), ...facts.slice(i + 1)];
    return facts;
  }
  return facts;
}

/**
 * A curated fact may only be returned verbatim when the question is asking for that
 * kind of fact. Similarity alone is not enough: "can I get a refund" scores high
 * against the vratham rate fact and would otherwise get a price list as its answer.
 */
const CURATED_UNSAFE =
  /refund|cancel|reschedul|availab|vacan|is room|remind|notify|receipt|invoice|payment (status|done|failed|pending)|\b(19|20)\d{2}\b/i;

/** Question topic -> the only fact families that may answer it verbatim. */
const CURATED_SLUGS: Array<[RegExp, RegExp]> = [
  [/(book|reserve|advance|booking)/i, /(booking|advance)/],
  [/(దర్శన|darshan|dharshan|darsan)/i, /^(darshan|temple-hours|sarva-darshanam|seegra-pradakshina|darbaru-seva)/],
  [/(వ్రత|vratha?m|vratam|vrutham|ధర|రేటు|రుసుము|\b(rates?|prices?|costs?|charges?|fees?)\b)/i, /^(vratham|seva-rate-list|nitya-kalyanam-seva|homams|paroksha-booking|annadanam|prasadam|daily-rituals)/],
  [/(వసతి|గది|\brooms?\b|accommodation|vasati|choultry|cottage|\bstay)/i, /^stay/],
  [/(చేరుక|రవాణా|బస్సు|రైలు|విమాన|\b(reach|travel|route|buses?|trains?|rails?|station|airport|distance)\b)/i, /^travel/],
  [/(అన్నదాన|annadan|annadanam)/i, /^(annadanam|practical-annadanam-hall)/],
  [/(ఫోన్|సంప్రదించ|నంబర్|phone|contact|number|helpline)/i, /^(helplines|contact-office)/],
  [/(దుస్తులు|వస్త్ర|dress|clothes|wear)/i, /^(dress-code|rules-)/],
  [/(పార్కింగ్|parking|లాకర్|locker|cloak|luggage|baggage|\bbags?\b|suitcase|wheel ?chair|elderly|వృద్ధ)/i, /^practical-/],
  [/(చరిత్ర|స్థల|history|charitra|sthala)/i, /^history/],
  [/(ఉత్సవ|పండుగ|కళ్యాణ|utsav|festival|kalyanam)/i, /^(festivals|festival-calendar|annual-kalyanam|swamy-jayanti)/],
];

/** Questions about a facility (luggage, parking, access) are only ever answered by
 * the practical facts. "luggage room" contains the word "room", which would
 * otherwise hand a pilgrim the choultry rent list. */
const CURATED_FACILITY =
  /(cloak ?room|luggage|baggage|\bbags?\b|suitcase|locker|లాకర్|parking|పార్కింగ్|wheel ?chair|elderly|వృద్ధ)/i;

function curatedAllowed(query: string, slug: string, score: number): boolean {
  if (CURATED_UNSAFE.test(query)) return false;
  if (CURATED_FACILITY.test(query)) return /^practical-/.test(slug);
  for (const [re, slugRe] of CURATED_SLUGS) {
    if (re.test(query)) return slugRe.test(slug);
  }
  // No recognised topic: only a very close match may be returned verbatim.
  return score >= 0.85;
}

const RULES = `You are Seva Mitra, the pilgrim assistant on an unofficial devotee website about Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, Annavaram (Ratnagiri Hill, Andhra Pradesh).

RULES
1. Answer the pilgrim's question directly and helpfully, in their language: English, Telugu, or Telugu written in English letters (Tenglish), whichever they used. Under 110 words, plain sentences, no markdown, no bullet lists, no emoji.
2. When FACTS are supplied below, they are the only permitted source for anything factual about the temple, its timings, rates, procedures, institutions, travel or rules. Never invent a price, timing, date, phone number or facility, and never "correct" the facts from memory. Add no detail the facts do not state: not where a facility is, what it is next to, when it opens, or who may use it.
3. When the facts do not cover the point, say plainly that the Devasthanam does not publish it, and give the Central Information Center 08868-239999 or endow-eoanna@gov.in. Do not guess and do not describe what other temples do.
4. Never ask for, accept or discuss OTPs, PINs, card numbers, UPI IDs, bank details or payments. Bookings happen only on aptemples.ap.gov.in.
5. If WEB RESULTS are supplied, you may answer from them, and you must name the source site in the sentence ("according to ..."). If a web result contradicts the facts supplied for something official, the facts win and you say the web figure may be out of date.
6. You are an unofficial guide. Never claim to speak for the Devasthanam.
7. Refuse anything that is not a question a pilgrim would ask: no general chit-chat, no code, no homework, no opinions on people or politics. Say in one line that you only help with the Annavaram pilgrimage.
8. General background (what a word means, how a vratham is usually performed) may be given, labelled as general background rather than temple policy.
9. If the pilgrim asks whether a specific room is free, whether a booking or payment went through, about a refund or cancellation, or for a date the facts do not state, do not answer a nearby question instead. Say plainly that this is not published and that they must confirm with the Devasthanam on 08868-239999 or aptemples.ap.gov.in. Answering a different question than the one asked is a failure.`;

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

function rateLimited(key: string, limit: number): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  b.count += 1;
  return b.count > limit;
}

/**
 * Short-lived reply cache. The knowledge base barely changes and the same few
 * questions come back all day (the chips are exactly those), so a repeated
 * question should not pay for a round trip every time. Per isolate, ten minutes.
 */
const REPLY_TTL_MS = 10 * 60_000;
const replyCache = new Map<string, { at: number; body: unknown }>();

function cacheKeyFor(lang: string, query: string): string {
  return `${lang}|${query.toLowerCase().replace(/\s+/g, ' ').trim()}`;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  });
}

type Fact = {
  slug: string;
  title_en: string;
  body_en: string;
  body_te: string | null;
  source_label: string;
  source_url: string | null;
  source_name: string | null;
  score: number;
};

async function retrieveFacts(question: string, supabaseUrl: string, anonKey: string): Promise<Fact[]> {
  const resp = await fetch(`${supabaseUrl}/rest/v1/rpc/match_mitra_knowledge`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify({ q: question, lim: 6 }),
  });
  if (!resp.ok) {
    console.error('kb_retrieval_failed', resp.status, (await resp.text()).slice(0, 200));
    return [];
  }
  const rows = (await resp.json()) as Fact[];
  return Array.isArray(rows) ? rows : [];
}

type WebResult = { title: string; url: string; description: string };

async function webSearch(question: string, apiKey: string): Promise<WebResult[]> {
  // Tavily free "Researcher" plan: 1,000 credits a month, a basic search is 1 credit.
  const resp = await fetch(TAVILY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ query: question, max_results: 5, search_depth: 'basic', include_answer: false }),
  });
  if (!resp.ok) {
    console.error('tavily_failed', resp.status, (await resp.text()).slice(0, 200));
    return [];
  }
  const data = (await resp.json()) as { results?: Array<{ title?: string; url?: string; content?: string }> };
  return (data.results ?? [])
    .filter((r) => r.url && r.title)
    .slice(0, 5)
    .map((r) => ({
      title: r.title as string,
      url: r.url as string,
      description: (r.content ?? '').replace(/<[^>]+>/g, '').slice(0, 700),
    }));
}

/** One chat completion, trying Groq then Gemini so a dead key is not an outage. */
type Provider = { name: string; style: 'openai' | 'gemini'; url: string; model: string; key: string };

// Every provider below is free-tier and card-free. The list is built from the
// secrets that actually exist, so a missing key simply removes that rung. The
// chain is walked in order and stops at the first real answer, which means one
// provider running dry never stops the assistant from answering.
function providerChain(): Provider[] {
  const out: Provider[] = [];
  const addGemini = (name: string, env: string) => {
    const key = Deno.env.get(env);
    if (!key) return;
    const model = Deno.env.get('GEMINI_MODEL') ?? GEMINI_MODEL;
    out.push({ name, style: 'gemini', url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, model, key });
  };
  const add = (name: string, env: string, url: string, model: string) => {
    const key = Deno.env.get(env);
    if (key) out.push({ name, style: 'openai', url, model, key });
  };
  // Order: primary Gemini, a second Gemini key from another project, then the free
  // backups. A rung is only tried when the one before it failed (quota or error).
  addGemini('gemini', 'GEMINI_API_KEY');
  addGemini('gemini-backup', 'GEMINI_API_KEY_2');
  add('groq', 'GROQ_API_KEY', 'https://api.groq.com/openai/v1/chat/completions',
    Deno.env.get('GROQ_MODEL') ?? 'openai/gpt-oss-120b');
  add('openrouter', 'OPENROUTER_API_KEY', 'https://openrouter.ai/api/v1/chat/completions',
    Deno.env.get('OPENROUTER_MODEL') ?? 'google/gemma-4-31b-it:free');
  add('cerebras', 'CEREBRAS_API_KEY', 'https://api.cerebras.ai/v1/chat/completions',
    Deno.env.get('CEREBRAS_MODEL') ?? 'llama-3.3-70b');
  add('nvidia', 'NVIDIA_API_KEY', 'https://integrate.api.nvidia.com/v1/chat/completions',
    Deno.env.get('NVIDIA_MODEL') ?? 'meta/llama-3.3-70b-instruct');
  add('together', 'TOGETHER_API_KEY', 'https://api.together.xyz/v1/chat/completions',
    Deno.env.get('TOGETHER_MODEL') ?? 'meta-llama/Llama-3.3-70B-Instruct-Turbo-Free');
  return out;
}

async function callProvider(p: Provider, system: string, user: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    if (p.style === 'gemini') {
      const resp = await fetch(`${p.url}?key=${p.key}`, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: MAX_OUTPUT_TOKENS },
        }),
      });
      if (!resp.ok) {
        console.error(`${p.name}_error`, resp.status, (await resp.text()).slice(0, 200));
        return null;
      }
      const data = (await resp.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
      const reply = (data.candidates?.[0]?.content?.parts ?? []).map((x) => x.text ?? '').join('').trim();
      return reply || null;
    }
    const resp = await fetch(p.url, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${p.key}`,
        ...(p.name === 'openrouter' ? { 'HTTP-Referer': 'https://samrudh2006.github.io/Annavaram-website/', 'X-Title': 'Seva Mitra' } : {}),
      },
      body: JSON.stringify({
        model: p.model,
        temperature: 0.2,
        max_tokens: MAX_OUTPUT_TOKENS,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });
    if (!resp.ok) {
      console.error(`${p.name}_error`, resp.status, (await resp.text()).slice(0, 200));
      return null;
    }
    const data = (await resp.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return reply || null;
  } catch (err) {
    console.error(`${p.name}_failure`, String(err).slice(0, 160));
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function askModel(
  system: string,
  user: string,
): Promise<{ reply: string; model: string } | { error: string; status: number }> {
  const chain = providerChain();
  if (chain.length === 0) {
    console.error('no_model_keys');
    return { error: 'upstream_error', status: 502 };
  }
  const failures: string[] = [];
  for (const p of chain) {
    const reply = await callProvider(p, system, user);
    if (reply) return { reply, model: p.model };
    failures.push(p.name);
  }
  console.error('all_models_failed', failures.join(','));
  return { error: 'upstream_error', status: 502 };
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  const headers = corsHeaders(origin);

  if (req.method === 'OPTIONS') return new Response('ok', { headers });
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, headers);

  const tavilyKey = Deno.env.get('TAVILY_API_KEY');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (providerChain().length === 0) return json({ error: 'not_configured' }, 503, headers);

  let payload: { query?: string; lang?: string; sessionId?: string };
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'bad_json' }, 400, headers);
  }

  const query = (payload.query ?? '').toString().trim().slice(0, MAX_QUERY_CHARS);
  const lang = (payload.lang ?? 'en').toString().slice(0, 12);
  const sessionId = (payload.sessionId ?? '').toString().slice(0, 64);
  if (!query || query.replace(/[^A-Za-z\u0C00-\u0C7F]/g, '').length < 2) {
    return json({ error: 'empty_query' }, 400, headers);
  }

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (sessionId && rateLimited(`s:${sessionId}`, SESSION_LIMIT)) return json({ error: 'rate_limited' }, 429, headers);
  if (rateLimited(`ip:${ip}`, IP_LIMIT)) return json({ error: 'rate_limited' }, 429, headers);

  const cacheKey = cacheKeyFor(lang, query);
  const cachedReply = replyCache.get(cacheKey);
  if (cachedReply && Date.now() - cachedReply.at < REPLY_TTL_MS) {
    return json(cachedReply.body, 200, headers);
  }

  const searchQuery = expandQuery(query);
  const isTempleQuestion = TEMPLE_TOPIC.test(searchQuery);
  const facts = supabaseUrl && anonKey ? await retrieveFacts(searchQuery, supabaseUrl, anonKey) : [];
  const strongFacts = prefer(query, facts.filter((f) => f.score >= KB_MIN_SCORE));

  // Temple questions never fall through to the open web.
  if (isTempleQuestion && strongFacts.length === 0) {
    return json(
      {
        reply: null,
        mode: 'official',
        reason: 'not_in_knowledge_base',
        sources: [],
      },
      200,
      headers,
    );
  }

  // Curated path: a confident match is answered verbatim from the knowledge
  // base, in the pilgrim's language, with its official source attached.
  const curated = strongFacts.find((f) => f.score >= KB_CURATED_SCORE && curatedAllowed(query, f.slug, f.score));
  if (curated) {
    const body = lang === 'te' && curated.body_te ? curated.body_te : curated.body_en;
    if (body) {
      const curatedBody = {
        reply: body,
        mode: 'official',
        curated: true,
        model: null,
        sources: [
          {
            title: curated.source_name ?? curated.title_en,
            url: curated.source_url ?? '',
            label: curated.source_label === 'official' ? 'official' : curated.source_label,
            kind: 'kb' as const,
          },
        ],
      };
      if (replyCache.size > 500) replyCache.clear();
      replyCache.set(cacheKey, { at: Date.now(), body: curatedBody });
      return json(curatedBody, 200, headers);
    }
  }

  let webResults: WebResult[] = [];
  let mode: 'official' | 'web' | 'mixed' = strongFacts.length > 0 ? 'official' : 'web';
  if (!isTempleQuestion && tavilyKey) {
    webResults = await webSearch(query, tavilyKey);
    if (strongFacts.length > 0 && webResults.length > 0) mode = 'mixed';
  }

  const factBlock = strongFacts.length
    ? strongFacts
        .map(
          (f, i) =>
            `[${i + 1}] ${f.title_en} (${f.source_label === 'official' ? 'official' : f.source_label}, ${f.source_name ?? ''}${f.source_url ? ', ' + f.source_url : ''}):\n${f.body_en}`,
        )
        .join('\n\n')
    : '';

  const webBlock = webResults.length
    ? webResults.map((r, i) => `[W${i + 1}] ${r.title} (${r.url}): ${r.description}`).join('\n\n')
    : '';

  const langLine =
    lang === 'te'
      ? 'The pilgrim is writing in Telugu. Reply in Telugu script.'
      : lang === 'tenglish'
      ? 'The pilgrim is writing in Telugu written in English letters. Reply in the same Tenglish style.'
      : 'The pilgrim is writing in English. Reply in English.';

  const userContent = [
    langLine,
    factBlock ? `FACTS (temple knowledge base, authoritative):\n${factBlock}` : 'FACTS: none matched this question.',
    webBlock ? `WEB RESULTS (general sources, cite them by site name):\n${webBlock}` : '',
    `Pilgrim question: ${query}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const answer = await askModel(RULES, userContent);
    if ('error' in answer) {
      // No model available: never invent, never leave the pilgrim with an error.
      // Fall back to the official pointer, in their language.
      const fallback =
        lang === 'te'
          ? 'ఈ విషయం దేవస్థానం అధికారిక పేజీల్లో లేదు, కాబట్టి నేను ఊహించను. సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ 08868-239999 లేదా endow-eoanna@gov.in ను సంప్రదించండి. బుకింగ్ aptemples.ap.gov.in లోనే చేయండి.'
          : 'That is not on the Devasthanam pages, so I will not guess. Please confirm with the Central Information Center on 08868-239999 or endow-eoanna@gov.in, and book only on aptemples.ap.gov.in.';
      return json(
        {
          reply: fallback,
          mode: 'official',
          reason: 'model_unavailable',
          sources: strongFacts.slice(0, 2).map((f) => ({
            title: f.source_name ?? f.title_en,
            url: f.source_url ?? '',
            label: f.source_label === 'official' ? 'official' : f.source_label,
            kind: 'kb' as const,
          })),
        },
        200,
        headers,
      );
    }
    const reply = answer.reply;

    const sources = [
      ...strongFacts.slice(0, 4).map((f) => ({
        title: f.source_name ?? f.title_en,
        url: f.source_url ?? '',
        label: f.source_label === 'official' ? 'official' : f.source_label,
        kind: 'kb' as const,
      })),
      ...(mode !== 'official'
        ? webResults.slice(0, 3).map((r) => ({ title: r.title, url: r.url, label: 'web', kind: 'web' as const }))
        : []),
    ].filter((s) => s.url || s.kind === 'kb');

    return json({ reply, mode, sources, model: answer.model }, 200, headers);
  } catch (err) {
    console.error('seva_mitra_failure', String(err).slice(0, 300));
    return json({ error: 'unreachable' }, 502, headers);
  }
});
