import { defineConfig, type Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';

function aiMockupMiddlewarePlugin(): Plugin {
  const handler = async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (req.url !== '/api/generate-mockup' || req.method !== 'POST') {
      next();
      return;
    }

    try {
      const chunks: Buffer[] = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      const apiKey =
        (req.headers['x-gemini-key'] as string | undefined)?.trim() ||
        process.env.GEMINI_IMAGE_API_KEY?.trim() ||
        process.env.GEMINI_API_KEY?.trim() ||
        '';

      if (!apiKey || !body.productBase64 || !body.logoBase64) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: false, fallback: 'local-pbr', reason: 'no-billed-key' }));
        return;
      }

      const promptText =
        `Generate a photorealistic 1:1 DSLR studio product photograph of the exact blank product from image 1 ` +
        `(${body.productName || 'textile product'}), customized by sublimating/printing the exact brand logo from image 2 ` +
        `onto the product fabric. Style direction: ${body.stylePrompt || 'clean refined textile customization'}. ` +
        `Preserve 100% of the exact logo artwork, letters, and proportions without adding extra random text, ` +
        `and preserve natural cloth folds, weave texture, seams, and studio lighting.`;

      for (const model of ['gemini-2.5-flash-image', 'gemini-3.1-flash-image']) {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { inlineData: { mimeType: 'image/jpeg', data: body.productBase64 } },
                    { inlineData: { mimeType: 'image/png', data: body.logoBase64 } },
                    { text: promptText },
                  ],
                },
              ],
              generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
            }),
          },
        );

        if (resp.ok) {
          const json = (await resp.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ inlineData?: { mimeType?: string; data?: string } }> };
            }>;
          };
          const parts = json.candidates?.[0]?.content?.parts || [];
          const imgPart = parts.find((p) => p.inlineData?.data);
          if (imgPart?.inlineData?.data) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: true,
                engine: model,
                mimeType: imgPart.inlineData.mimeType || 'image/png',
                imageBase64: imgPart.inlineData.data,
              }),
            );
            return;
          }
        }
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, fallback: 'local-pbr', reason: 'quota-or-capacity' }));
    } catch {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, fallback: 'local-pbr', reason: 'exception' }));
    }
  };

  return {
    name: 'ffdecoraru-ai-mockup-api',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [aiMockupMiddlewarePlugin()],
  build: {
    target: 'es2022',
    cssMinify: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
  server: {
    port: 4321,
    host: true,
  },
});
