import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// API route for AI Film Blueprint Generator
app.post('/api/film-blueprint', async (req, res) => {
  try {
    const { coupleNames, weddingDate, venueLocation, aesthetic, musicVibe, notes } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY environment variable is not set.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are the lead director and creative visionary at "Ashton's Films", an elite luxury cinematic wedding videography studio known for timeless, emotional, nostalgic, and editorial wedding films.

Create a bespoke, deeply personal, and highly evocative Cinematic Wedding Film Blueprint for:
- Couple: ${coupleNames || 'The Couple'}
- Wedding Date: ${weddingDate || 'TBD'}
- Venue / Location: ${venueLocation || 'Coastal Villa / Scenic Estate'}
- Desired Vibe/Aesthetic: ${aesthetic || 'Earthy Nostalgic & Editorial'}
- Music & Scoring Preference: ${musicVibe || 'Cinematic Orchestral & Soft Acoustic'}
- Special Details / Notes: ${notes || 'Focus on candid emotional moments and Golden Hour magic.'}

Please respond ONLY with a valid JSON object matching this exact structure (no markdown fences around it, just raw JSON):
{
  "filmTitle": "A custom evocative title for their film (e.g. 'Gold in the Pines', 'Venetian Echoes', 'The Light Between Us')",
  "tagline": "A romantic, cinematic line encapsulating their unique love story",
  "recommendedCoverageStyle": "35mm Analog & Super 8 Hybrid with 4K Cinema Primes",
  "colorGradingPalette": {
    "name": "Warm Golden Hour & Muted Earth Tones",
    "description": "Skin tones rendered in soft natural warmth with gentle shadow roll-offs and high-contrast highlight retention."
  },
  "soundscapeStrategy": {
    "musicGenre": "Cinematic Indie Acoustic Swells & Ambient Piano",
    "audioHighlights": [
      "Crystal-clear wireless lapel vows recording",
      "Ambient wind & ocean waves captured on spatial mic",
      "Soft letter exchange audio overlay during prep"
    ]
  },
  "storyboardHighlights": [
    { "phase": "Morning Preparation", "shotIdea": "Soft natural window light illuminating lace and hand-written letters.", "vibe": "Quiet & Intimate" },
    { "phase": "First Look / Quiet Vows", "shotIdea": "Slow-motion telephoto focus rack as groom turns around under olive trees.", "vibe": "Emotional & Raw" },
    { "phase": "Sunset Ceremony & Sunset Session", "shotIdea": "Wide anamorphic golden hour tracking shot of couple strolling through tall grass.", "vibe": "Breathtaking & Romantic" },
    { "phase": "After-Dark Reception", "shotIdea": "Grainy Super 8mm flash footage of sparkler exit & vintage getaway convertible.", "vibe": "Nostalgic & Jubilant" }
  ],
  "recommendedPackage": "The Feature Cinema",
  "ashtonPersonalNote": "Your wedding venue and vibe lend themselves beautifully to cinematic storytelling. I cannot wait to preserve every glance and tear in 24fps motion."
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '{}';
    const data = JSON.parse(text);
    return res.json(data);
  } catch (err: any) {
    console.error('Error in film blueprint generation:', err);
    return res.status(500).json({ error: err?.message || 'Failed to generate film blueprint' });
  }
});

async function startServer() {
  // Serve frontend in production or proxy/dev setup
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    // In development, handle Vite dev server as middleware
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (e) {
      console.error('Failed to initialize Vite middleware', e);
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
