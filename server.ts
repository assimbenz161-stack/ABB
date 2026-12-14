import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getAiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.post('/api/generate-art', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          error:
            'GEMINI_API_KEY is not configured. Add your Gemini API key in Settings > Secrets or upload custom artwork.',
        });
        return;
      }

      const { prompt, aspectRatio = '1:1' } = req.body as {
        prompt?: string;
        aspectRatio?: string;
      };

      if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 4) {
        res.status(400).json({ error: 'A descriptive art prompt is required.' });
        return;
      }

      const allowedRatios = new Set(['1:1', '16:9', '3:4', '4:3', '9:16']);
      const safeRatio = allowedRatios.has(aspectRatio) ? aspectRatio : '1:1';

      const ai = getAiClient(apiKey);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `${prompt.trim()}. AAA dark fantasy digital painting, rich brushwork, dramatic lighting, moody atmosphere, no text, no letters, no watermark, no card border.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: safeRatio as '1:1' | '16:9' | '3:4' | '4:3' | '9:16',
          },
        },
      });

      let imageDataUrl: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!imageDataUrl) {
        res.status(502).json({
          error: 'The image model did not return an image. Please refine your prompt and try again.',
        });
        return;
      }

      res.json({ imageDataUrl });
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : 'Failed to generate artwork via Gemini Image API.';
      const isQuota =
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.toLowerCase().includes('quota');
      const isAuth = rawMessage.includes('403') || rawMessage.includes('API_KEY');
      const status = isQuota ? 429 : isAuth ? 403 : 500;
      const friendlyMessage = isQuota
        ? 'Gemini image generation quota is currently unavailable on this key. Bundled painted art and custom image uploads remain active.'
        : rawMessage;
      res.status(status).json({ error: friendlyMessage });
    }
  });

  app.post('/api/remove-character', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          code: 'MISSING_KEY',
          error:
            'GEMINI_API_KEY is not configured. Add your Gemini API key in Settings > Secrets to enable AI character removal.',
        });
        return;
      }

      const {
        imageDataUrl,
        cardName,
        aspectRatio = '3:4',
      } = req.body as {
        imageDataUrl?: string;
        cardName?: string;
        aspectRatio?: string;
      };

      if (typeof imageDataUrl !== 'string') {
        res.status(400).json({ error: 'A portrait image data URL is required.' });
        return;
      }

      const match = imageDataUrl.match(
        /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i
      );
      if (!match) {
        res.status(400).json({
          error: 'Invalid image format. Expected a base64 PNG, JPEG, or WebP data URL.',
        });
        return;
      }

      const mimeType = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
      const base64Data = match[2].replace(/\s+/g, '');

      const allowedRatios = new Set(['1:1', '16:9', '3:4', '4:3', '9:16']);
      const safeRatio = allowedRatios.has(aspectRatio) ? aspectRatio : '3:4';

      const subjectHint =
        typeof cardName === 'string' && cardName.trim().length > 0
          ? ` (currently featuring ${cardName.trim()})`
          : '';

      const editInstruction = [
        `Edit this dark fantasy card illustration${subjectHint} to completely remove the character, warrior, monster, creature, person, armor, cloak, weapons, and foreground combat impact effects.`,
        'Reconstruct and seamlessly inpaint only the empty background environment behind where the subject stood — preserve the exact surrounding scenery, stone architecture, ruins, floor, mist, sky, perspective, color palette, dark fantasy digital brushwork, and moody lighting.',
        'Do NOT leave any person, creature, silhouette, shadow of the character, weapon, text, watermark, or card frame. Output only the clean, uninhabited background scene.',
      ].join(' ');

      const ai = getAiClient(apiKey);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Data,
              },
            },
            {
              text: editInstruction,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: safeRatio as '1:1' | '16:9' | '3:4' | '4:3' | '9:16',
          },
        },
      });

      let outputDataUrl: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const outMime = part.inlineData.mimeType ?? 'image/png';
          outputDataUrl = `data:${outMime};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!outputDataUrl) {
        res.status(502).json({
          error: 'The AI image editor did not return an edited background image. Please try again.',
        });
        return;
      }

      res.json({ imageDataUrl: outputDataUrl });
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : 'Failed to remove character via Gemini Image API.';
      const isQuota =
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.toLowerCase().includes('quota');
      const isAuth = rawMessage.includes('403') || rawMessage.includes('API_KEY');
      const status = isQuota ? 429 : isAuth ? 403 : 500;
      const code = isQuota ? 'QUOTA_EXHAUSTED' : isAuth ? 'AUTH_ERROR' : 'UPSTREAM_ERROR';
      const friendlyMessage = isQuota
        ? 'Gemini image quota is currently unavailable on this key.'
        : rawMessage;
      res.status(status).json({ error: friendlyMessage, code });
    }
  });

  app.post('/api/detect-character-mask', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          code: 'MISSING_KEY',
          error:
            'GEMINI_API_KEY is not configured. Add your Gemini API key in Settings > Secrets or use the Local Smart Eraser method.',
        });
        return;
      }

      const { imageDataUrl, cardName } = req.body as {
        imageDataUrl?: string;
        cardName?: string;
      };

      if (typeof imageDataUrl !== 'string') {
        res.status(400).json({ error: 'A portrait image data URL is required.' });
        return;
      }

      const match = imageDataUrl.match(
        /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i
      );
      if (!match) {
        res.status(400).json({ error: 'Invalid image format.' });
        return;
      }

      const mimeType = match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
      const base64Data = match[2].replace(/\s+/g, '');
      const subjectHint =
        typeof cardName === 'string' && cardName.trim().length > 0
          ? ` (${cardName.trim()})`
          : '';

      const promptText = [
        `Inspect this dark fantasy card illustration${subjectHint} and trace tight polygon outlines around the foreground character, warrior, creature, armor, cloak, wings, held weapon(s), and foreground impact glow so they can be erased cleanly without erasing the stone/sky background.`,
        'Use normalized coordinates from 0 to 1000 where (0,0) is top-left and (1000,1000) is bottom-right.',
        'Return 1 to 4 polygons (each with 6 to 16 clockwise points) tightly enclosing the subject and weapons only.',
      ].join(' ');

      const ai = getAiClient(apiKey);
      const schema = {
        type: Type.OBJECT,
        properties: {
          subjectDescription: {
            type: Type.STRING,
            description: 'Short label of the detected character or creature',
          },
          polygons: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                points: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      x: { type: Type.INTEGER },
                      y: { type: Type.INTEGER },
                    },
                    required: ['x', 'y'],
                  },
                },
              },
              required: ['points'],
            },
          },
        },
        required: ['polygons'],
      };

      let rawText = '';
      let modelUsed = 'gemini-4-hydrogen';
      try {
        const resp = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: {
            parts: [
              { inlineData: { mimeType, data: base64Data } },
              { text: promptText },
            ],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
          },
        });
        rawText = resp.text ?? '';
      } catch (primaryErr: unknown) {
        const msg = primaryErr instanceof Error ? primaryErr.message : '';
        if (msg.includes('404') || msg.includes('NOT_FOUND')) {
          modelUsed = 'gemini-2.5-flash';
          const fallbackResp = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
              parts: [
                { inlineData: { mimeType, data: base64Data } },
                { text: promptText },
              ],
            },
            config: {
              responseMimeType: 'application/json',
              responseSchema: schema,
            },
          });
          rawText = fallbackResp.text ?? '';
        } else {
          throw primaryErr;
        }
      }

      const parsed = JSON.parse(rawText || '{}') as {
        subjectDescription?: string;
        polygons?: Array<{ points?: Array<{ x?: number; y?: number }> }>;
      };

      const polygons = Array.isArray(parsed.polygons)
        ? parsed.polygons
            .map((poly) => ({
              points: Array.isArray(poly.points)
                ? poly.points
                    .filter(
                      (pt) =>
                        typeof pt?.x === 'number' &&
                        typeof pt?.y === 'number' &&
                        Number.isFinite(pt.x) &&
                        Number.isFinite(pt.y)
                    )
                    .map((pt) => ({
                      x: Math.min(1000, Math.max(0, Math.round(pt.x!))),
                      y: Math.min(1000, Math.max(0, Math.round(pt.y!))),
                    }))
                : [],
            }))
            .filter((poly) => poly.points.length >= 3)
        : [];

      if (polygons.length === 0) {
        res.status(502).json({
          code: 'UPSTREAM_ERROR',
          error: 'Vision model did not locate subject mask polygons.',
        });
        return;
      }

      res.json({
        polygons,
        subjectDescription: parsed.subjectDescription ?? '',
        modelUsed,
      });
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : 'Failed to detect character outline with Gemini Vision.';
      const isQuota =
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.toLowerCase().includes('quota');
      const isAuth = rawMessage.includes('403') || rawMessage.includes('API_KEY');
      const status = isQuota ? 429 : isAuth ? 403 : 500;
      const code = isQuota ? 'QUOTA_EXHAUSTED' : isAuth ? 'AUTH_ERROR' : 'UPSTREAM_ERROR';
      res.status(status).json({ error: rawMessage, code });
    }
  });

  app.post('/api/generate-text', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          error:
            'GEMINI_API_KEY is not configured. Add your Gemini API key in Settings > Secrets to enable AI card forging.',
        });
        return;
      }

      const { system, prompt } = req.body as { system?: string; prompt?: unknown };
      if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 4) {
        res.status(400).json({ error: 'A prompt is required for AI generation.' });
        return;
      }
      const safeSystem =
        typeof system === 'string' && system.trim().length > 0 ? system.trim() : undefined;

      const ai = getAiClient(apiKey);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt.trim(),
        config: {
          ...(safeSystem ? { systemInstruction: safeSystem } : {}),
          responseMimeType: 'application/json',
          temperature: 0.95,
        },
      });

      const text = response.text ?? '';
      if (!text.trim()) {
        res.status(502).json({ error: 'Gemini returned an empty response. Please try again.' });
        return;
      }

      res.json({ text });
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : 'Failed to generate text via Gemini API.';
      const isQuota =
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.toLowerCase().includes('quota');
      const isAuth = rawMessage.includes('403') || rawMessage.includes('API_KEY');
      const status = isQuota ? 429 : isAuth ? 403 : 500;
      const friendlyMessage = isQuota
        ? 'Gemini text generation quota is currently unavailable on this key. Try again shortly or fill the card in manually.'
        : rawMessage;
      res.status(status).json({ error: friendlyMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Abyssal Legends server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
