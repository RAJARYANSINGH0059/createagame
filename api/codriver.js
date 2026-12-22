export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (req.method !== 'POST' || !key) return res.status(503).json({ error: 'offline' });
  const state = JSON.stringify(req.body?.state ?? {}).slice(0, 600);
  const model = process.env.GEMINI_MODEL || 'gemini-flash-latest';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text:
      `You are a driving co-driver in the game OpenRoad. Places: Monsoon Fuel, Kaapi Corner, The Workshop, Lot 08. Invent no other places and never claim a task is done. Give one tip under 25 words. State: ${state}` }] }] })
  });
  const data = await r.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  res.status(text ? 200 : 502).json({ text });
}
