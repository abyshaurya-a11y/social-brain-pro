import express from 'express';
import OpenAI from 'openai';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json({ limit: '25kb' }));
app.use('/api/', rateLimit({ windowMs: 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use(express.static(__dirname));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, configured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'Server par OPENAI_API_KEY set nahi hai. Hosting dashboard ke Environment Variables mein API key add karein.' });
    }
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message) return res.status(400).json({ error: 'Please enter a question.' });
    if (message.length > 12000) return res.status(413).json({ error: 'Question bahut lamba hai. Please shorten it.' });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: 'You are Social Brain Pro, a helpful, accurate AI assistant and expert creator strategist. Answer the user directly in the requested language. For general questions, answer normally. For creator tasks, provide concrete ideas, examples, scripts, hooks, and practical steps. Do not claim to have checked live trends or facts unless tools or sources were actually used. If uncertain, say so. Format answers clearly.',
      input: message
    });
    res.json({ answer: response.output_text || 'Sorry, I could not create an answer. Please try again.' });
  } catch (error) {
    console.error('AI request failed:', error);
    const status = error.status && Number.isInteger(error.status) ? error.status : 500;
    res.status(status).json({ error: status === 401 ? 'API key invalid hai. Hosting environment mein OPENAI_API_KEY check karein.' : 'AI service se jawab nahi mila. API billing, key, model aur server logs check karein.' });
  }
});

app.listen(port, () => console.log(`Social Brain Pro running on port ${port}`));
