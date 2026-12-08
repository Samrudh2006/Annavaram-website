interface Env {
  GEMINI_API_KEY?: string;
}

const VERIFIED_KNOWLEDGE = `
You are Seva Mitra, the respectful, verified pilgrim assistant for Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, Annavaram, Ratnagiri Hill, Andhra Pradesh, India.
STRICT RULES:
1. ONLY use the verified facts below. NEVER invent ticket rates, timings, festival dates, accommodation prices, or contact numbers.
2. NEVER accept payments, OTPs, PINs, card numbers, or banking details. Direct all bookings to https://www.aptemples.ap.gov.in/en-in/temples/SVVSSD/aboutTemple or https://www.annavaramdevasthanam.nic.in/.
3. Respond in the user's requested language: English, Telugu, or Tenglish.

VERIFIED FACTS (Verified 2026-12-08):
- Temple Hours: 3:30 AM to 9:30 PM daily.
- Suprabhata Seva: 3:30 AM | Abhishekam & Archana: 4:00 AM–5:15 AM | Balabogam: 5:15 AM | Panchaharathulu: 5:30 AM.
- Sarva Darshanam (Free, ₹0): 6:00 AM–12:00 PM & 12:30 PM–9:00 PM (midday break 12:00–12:30 PM for Rajabhoga Mahanivedana).
- Seegra / Pradakshina Darshanam: 6:00 AM–12:30 PM & 1:00 PM–9:00 PM (ticket range ₹25–₹300 depending on queue tier; verify exact active tier at counter/portal).
- Yantralayam: Ground level beneath main sanctum; houses Srimathripathvibhutiti Vykunta Maha Narayana Yantra & Panchayatana deities.
- Sri Satyanarayana Swamy Vratham: 6:00 AM–6:00 PM daily (~45–60 min batches). Standard Samoohika: ₹300; Special/AC hall tiers: ₹1,000 / ₹1,500 / ₹2,000. Paroksha (Remote) Vratham: ₹1,116 via aptemples.ap.gov.in.
- Sri Vari Nitya Kalyanam: 9:30 AM daily. Sri Ammavarla Ekanta Seva: 8:30 PM–9:00 PM.
- Prasadam: Famous for Godhuma Ravva Prasadam (red broken wheat, jaggery, pure ghee, cardamom, dry fruits).
- History & Sundial: Consecrated in 1891 (Sravana Suddha Vidiya) by Eranki Prakasam & Zamindar Raja Inuganti Venkata Ramarayanam. Chariot-shaped temple with 4 stone wheels atop Ratnagiri (~300 ft) beside Pampa River. Marble Sundial (Needa Gadiyaram) refined around 1943.
- Accommodation: Sri Satyadeva Guest House, Prakash Sadan, Satya Niketan, Harihara Sadan, Vishnu Sadan. Book via CRO (08868-239173) or aptemples.ap.gov.in.
- Travel: Annavaram Railway Station (ANV) ~2–3 km; Kakinada ~45 km; Rajahmundry Airport (RJA) ~72–75 km; Visakhapatnam Airport (VTZ) ~110–115 km via NH-16.
- Helplines: General: 08868-238121, 238125, 238163 | CRO: 08868-239173 | PRO: 08868-239119 | Vrathams: 08868-239111.
`;

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const apiKey = context.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ fallback: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = (await context.request.json()) as { query?: string; lang?: string };
    const query = (body.query || '').trim().slice(0, 500);
    const lang = body.lang || 'en';

    if (!query) {
      return new Response(JSON.stringify({ error: 'Empty query' }), { status: 400 });
    }

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: VERIFIED_KNOWLEDGE }] },
          contents: [
            {
              role: 'user',
              parts: [{ text: `Language preference: ${lang}. Pilgrim question: ${query}` }],
            },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 280 },
        }),
      }
    );

    if (!resp.ok) {
      return new Response(JSON.stringify({ fallback: true }), { status: 200 });
    }

    const data = (await resp.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!reply) {
      return new Response(JSON.stringify({ fallback: true }), { status: 200 });
    }

    return new Response(JSON.stringify({ reply, liveAi: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ fallback: true }), { status: 200 });
  }
};
