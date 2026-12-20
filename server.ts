import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface KitRequestBody {
  niche?: string;
  audience?: string;
  market?: 'india' | 'global' | 'hybrid';
  language?: 'hinglish' | 'english';
}

app.post('/api/generate-kit', async (req, res) => {
  try {
    const body = (req.body ?? {}) as KitRequestBody;
    const niche = String(body.niche ?? '').trim().slice(0, 120);
    const audience = String(body.audience ?? '').trim().slice(0, 120);
    const market = body.market === 'global' || body.market === 'hybrid' ? body.market : 'india';
    const language = body.language === 'english' ? 'english' : 'hinglish';

    if (!niche) {
      res.status(400).json({ error: 'Please enter a niche or product category.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please check your app Secrets panel.',
      });
      return;
    }

    const systemInstruction = `You are the AI automation engine inside LinkMint — a passive-income storefront & affiliate deal platform for India and global markets.
Write crisp, high-converting, practical, realistic output in ${
      language === 'hinglish' ? 'natural Hinglish (Roman Hindi mixed with clean English business terms)' : 'clear global English'
    }.
No hype, no unrealistic income guarantees, include genuine ASCI/affiliate disclosure reminder.
Target market: ${market}. Focus on actionable automation where the user spends only 10-15 minutes/day.`;

    const prompt = `Create a ready-to-publish LinkMint passive-income campaign kit for:
- Niche: ${niche}
- Primary Audience: ${audience || 'General online shoppers & side-hustlers'}
- Market: ${market}

Return structured JSON matching the requested schema.`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            campaignTitle: { type: 'string' },
            whatsappPost: { type: 'string', description: 'Ready-to-forward WhatsApp/Telegram deal post with disclosure' },
            reelHook: { type: 'string', description: '3-second Instagram Reel / YouTube Short hook' },
            recommendedNetworks: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  network: { type: 'string' },
                  region: { type: 'string' },
                  commissionRange: { type: 'string' },
                  whyItFits: { type: 'string' },
                },
                required: ['network', 'region', 'commissionRange', 'whyItFits'],
              },
            },
            digitalProduct: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                suggestedPriceInr: { type: 'string' },
                suggestedPriceUsd: { type: 'string' },
                modules: {
                  type: 'array',
                  items: { type: 'string' },
                },
              },
              required: ['title', 'suggestedPriceInr', 'suggestedPriceUsd', 'modules'],
            },
            dailyRoutineMinutes: { type: 'string' },
            estimatedMonthlyClicks: { type: 'string' },
            complianceNote: { type: 'string' },
          },
          required: [
            'campaignTitle',
            'whatsappPost',
            'reelHook',
            'recommendedNetworks',
            'digitalProduct',
            'dailyRoutineMinutes',
            'estimatedMonthlyClicks',
            'complianceNote',
          ],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Model returned an empty response. Please try again.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({ kit: parsed });
  } catch (err: unknown) {
    console.error('Error in /api/generate-kit:', err);
    const message =
      err instanceof Error ? err.message : 'Failed to generate AI campaign kit.';
    res.status(500).json({ error: message });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LinkMint server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
