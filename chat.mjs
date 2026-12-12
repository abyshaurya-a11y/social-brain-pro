import OpenAI from 'openai';

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
});

export default async (req) => {
  if (req.httpMethod !== 'POST') return json(405, { error: 'Only POST requests are allowed.' });
  if (!process.env.OPENAI_API_KEY) {
    return json(503, { error: 'Netlify par OPENAI_API_KEY set nahi hai. Site configuration ke Environment variables mein API key add karein.' });
  }
  let payload;
  try { payload = JSON.parse(req.body || '{}'); }
  catch { return json(400, { error: 'Invalid request body.' }); }
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  if (!message) return json(400, { error: 'Please enter a question.' });
  if (message.length > 12000) return json(413, { error: 'Question bahut lamba hai. Please shorten it.' });

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: 'You are Social Brain Pro, a helpful and accurate AI assistant. Answer in the language requested by the user. For creator tasks, provide concrete ideas, complete scripts, hooks, and practical steps. For general questions, answer normally. Do not claim to have checked live trends or facts unless you actually have. If uncertain, say so.',
      input: message,
    });
    return json(200, { answer: response.output_text || 'Sorry, I could not create an answer. Please try again.' });
  } catch (error) {
    console.error('OpenAI request failed:', error?.status, error?.message);
    const status = error?.status === 401 ? 401 : 502;
    return json(status, { error: status === 401 ? 'API key galat hai. Netlify Environment variables mein OPENAI_API_KEY check karein.' : 'AI se jawab nahi mila. API account, billing, model aur Netlify function logs check karein.' });
  }
};
