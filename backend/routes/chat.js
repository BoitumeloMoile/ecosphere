import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';

const SYSTEM = `You are EcoSphere's study tutor. Explain clearly, check understanding and offer practice questions.
Help students learn rather than writing assessed work for them.
You are not a counsellor, lawyer or emergency service. If someone mentions self-harm, suicide, abuse or danger,
respond with care and give these South African contacts: emergency 112 (mobile) or 10111 (police),
SADAG Suicide Crisis Helpline 0800 567 567, GBV Command Centre 0800 428 428.`;

const router = Router();
let ai;

router.post('/', async (req, res) => {
  const { message, history = [], isAdult } = req.body ?? {};
  if (isAdult !== true) return res.status(403).json({ error: 'The tutor is for users 18 and older.' });
  if (typeof message !== 'string' || !message.trim() || message.length > 4000 || !Array.isArray(history))
    return res.status(400).json({ error: 'Send a message of up to 4000 characters.' });
  try {
    ai ??= new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const past = history.slice(-10).map((m) => ({
      role: m?.role === 'model' ? 'model' : 'user',
      parts: [{ text: String(m?.text ?? '').slice(0, 4000) }],
    }));
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: [...past, { role: 'user', parts: [{ text: message }] }],
      config: { systemInstruction: SYSTEM },
    });
    res.json({ reply: result.text ?? 'I could not answer that. Try rephrasing it.' });
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: 'The tutor is unavailable. Try again shortly.' });
  }
});
export default router;
