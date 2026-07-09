/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const PORT = 3000;
let aiClient: GoogleGenAI | null = null;

// Lazy initialization of GoogleGenAI SDK to avoid crashing on start if API key is missing
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY is not configured in environment variables.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for AI Spice Sommelier
  app.post('/api/sommelier/generate', async (req, res) => {
    try {
      const { spiceName, ingredient, mood, language } = req.body;
      
      let ai;
      try {
        ai = getGeminiClient();
      } catch (err: any) {
        console.warn('AI Client init failed:', err.message);
        // Fallback response with beautiful mock content in case key is missing
        return res.json({
          recipeTitle: `Gourmet ${spiceName || 'Ceyvana'} Infused Delight`,
          ingredients: [
            `1 tbsp Ceyvana ${spiceName || 'Ceylon Spices'}`,
            `200g Fresh ${ingredient || 'Aromatic Ingredients'}`,
            `3 tbsp Extra Virgin Olive Oil or Pure Coconut Oil`,
            `Sea Salt and Cracked Black Pepper to taste`,
            `Fresh herbs (Cilantro or Mint) for premium plating`
          ],
          instructions: [
            `Gently heat the oils in a heavy-bottomed copper skillet to release raw volatile notes.`,
            `Toast the Ceyvana spices on medium heat for 45 seconds until intensely fragrant.`,
            `Incorporate the ${ingredient || 'main ingredient'} and fold carefully to glaze completely with the aromatic oils.`,
            `Slow-cook at low heat to let the spice core fully penetrate the ingredients.`,
            `Plate elegantly on a warm ceramic dish, finishing with fresh herbs and a dust of micro-ground spice.`
          ],
          pairingNotes: `This dish thrives in a ${mood || 'luxury and sophisticated'} dining environment, paired beautifully with a chilled dry white wine or an artisanal herbal black infusion.`,
          isMock: true,
          errorWarning: 'GEMINI_API_KEY is not configured in the Secrets panel. This elegant fallback recipe is displayed in the meantime.'
        });
      }

      const systemPrompt = `You are a world-class Michelin-star Culinary Chef and "Ceyvana" Spice Sommelier. 
Your goal is to create an elegant, luxury, spice-infused recipe based on the user's selected Ceyvana spice, their available ingredient, and the dining mood.
You must return your response in clean JSON format matching the schema requested. Keep instructions sophisticated yet clear. Write in the requested language: ${language || 'en'}.`;

      const userPrompt = `Create an exceptional gourmet recipe featuring:
- Ceyvana Spice: ${spiceName}
- Main Ingredient: ${ingredient || 'Chef\'s choice'}
- Desired Dining Mood: ${mood || 'Luxury Gastronomy'}

Please respond in JSON format with exactly these fields:
{
  "recipeTitle": "A highly creative, elegant, luxury culinary title",
  "ingredients": ["array of precise luxury ingredients with quantities"],
  "instructions": ["step 1", "step 2", "step 3", "step 4", "step 5"],
  "pairingNotes": "A sophisticated sommelier suggestion for wine, tea, or atmosphere pairing"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: 'application/json',
          temperature: 0.8,
        },
      });

      const responseText = response.text || '{}';
      try {
        const recipeData = JSON.parse(responseText.trim());
        return res.json({ ...recipeData, isMock: false });
      } catch (parseError) {
        console.error('Failed to parse Gemini response as JSON:', responseText);
        // Fallback if parsing fails
        return res.status(500).json({ error: 'Failed to format recipe. Please try again.' });
      }

    } catch (error: any) {
      console.error('Sommelier Endpoint Error:', error);
      res.status(500).json({ error: error.message || 'An unexpected error occurred.' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date() });
  });

  // Serve static client assets in development vs production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ceyvana server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
