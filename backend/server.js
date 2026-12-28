import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import chat from './routes/chat.js';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json({ limit: '50kb' }));
app.use('/api/chat', rateLimit({ windowMs: 60_000, limit: 15 }), chat);
app.listen(3001, () => console.log('API on http://localhost:3001'));
