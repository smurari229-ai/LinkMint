import { GoogleGenAI } from '@google/genai';

type Request = {
  method?: string;
  body?: unknown;
};
type Response = {
  status(code: number): Response;
  json(body: unknown): void;
  setHeader(name: string, value: string): void;
};

const responseSchema = {
  type: 'object',
  properties: {
    campaignTitle: { type: 'string' },
    whatsappPost: { type: 'string' },
    reelHook: { type: 'string' },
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
        modules: { type: 'array', items: { type: 'string' } },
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
};

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'AI is not configured yet. Add GEMINI_API_KEY in Vercel Project Settings → Environment Variables.',
      code: 'GEMINI_API_KEY_MISSING',
    });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
    niche?: unknown;
    audience?: unknown;
    market?: unknown;
    language?: unknown;
  };
  const niche = String(body.niche ?? '').trim().slice(0, 120);
  const audience = String(body.audience ?? '').trim().slice(0, 120);
  const market = body.market === 'global' || body.market === 'hybrid' ? body.market : 'india';
  const language = body.language === 'english' ? 'english' : 'hinglish';

  if (!niche) {
    return res.status(400).json({ error: 'Please enter a niche or product category.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Create a practical, ready-to-publish affiliate campaign kit.
Niche: ${niche}
Audience: ${audience || 'General online shoppers'}
Target market: ${market}
Language: ${language === 'hinglish' ? 'natural Roman Hindi + English business terms' : 'clear English'}

Return useful, truthful content. Do not promise earnings or invent verified commissions. Clearly label affiliate links as advertising/affiliate content. Recommend networks only as options to independently verify. Include a WhatsApp post, a short-video hook, network suggestions, a small digital-product outline, realistic daily work time, a conservative click estimate, and a compliance note.`,
      system_instruction:
        'You are LinkMint’s practical affiliate campaign assistant. Be accurate, conservative, transparent, and avoid income guarantees.',
      generation_config: { thinking_level: 'low', max_output_tokens: 1800 },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: responseSchema,
      },
    });

    const output = interaction.output_text?.trim();
    if (!output) {
      return res.status(502).json({ error: 'The AI returned an empty response. Please retry.' });
    }

    let kit: unknown;
    try {
      kit = JSON.parse(output);
    } catch {
      return res.status(502).json({ error: 'The AI response was not valid JSON. Please retry.' });
    }

    return res.status(200).json({ kit });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'AI generation failed.';
    console.error('LinkMint generate-kit error:', message);
    return res.status(502).json({
      error: 'AI generation failed. Check the Gemini API key, model access, and API quota.',
      code: 'AI_GENERATION_FAILED',
    });
  }
}
