import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper for lazy Gemini AI instance
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({ apiKey });
  }

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Custom Trip Plan Generator API Endpoint
  app.post('/api/custom-trip', async (req, res) => {
    try {
      const { destinations, durationDays, travelersCount, accommodationStyle, specialRequirements, dietaryPreferences } = req.body;

      const ai = getGeminiClient();
      if (!ai) {
        // Fallback response if GEMINI_API_KEY is not set
        return res.json({
          title: `Custom ${durationDays}-Day ${accommodationStyle} Sri Lanka Journey`,
          summary: `Tailored for ${travelersCount} traveler(s) exploring ${destinations?.join(', ') || 'Sri Lanka'}. Designed with safe, inclusive hospitality and full flexibility.`,
          days: Array.from({ length: Math.min(durationDays || 7, 10) }, (_, i) => ({
            day: i + 1,
            title: i === 0 ? 'Arrival & Gentle Coastal Welcome' : i === Math.min(durationDays || 7, 10) - 1 ? 'Colombo Culture & Departure' : `Exploring ${destinations?.[i % (destinations?.length || 1)] || 'Cultural Wonders'}`,
            description: `A carefully paced day focusing on immersive authentic experiences, inclusive dining, and comfortable private transport.`,
            location: destinations?.[i % (destinations?.length || 1)] || 'Sri Lanka',
            activities: ['Private Chauffeur Travel', 'Handpicked Inclusive Dining', 'Guided Scenic Exploration']
          })),
          estimatedPricePerPerson: Math.round(120 * (durationDays || 7) + (accommodationStyle === 'Luxury Resorts' ? 600 : 350))
        });
      }

      const prompt = `You are the lead travel designer at Unity Horizon Lanka, a premier sustainable, inclusive luxury travel agency in Sri Lanka.
Craft a bespoke, realistic itinerary based on the following request:
- Destinations: ${destinations?.join(', ') || 'Highlights of Sri Lanka'}
- Duration: ${durationDays || 7} Days
- Travelers: ${travelersCount || 2} Person(s)
- Accommodation Style: ${accommodationStyle || 'Boutique Luxury'}
- Special Requirements / Accessibility / LGBTQ+ Inclusion: ${specialRequirements?.join(', ') || 'None specified'}
- Dietary Preferences: ${dietaryPreferences || 'None'}

Return ONLY a JSON object with this format:
{
  "title": "Bespoke Journey Title",
  "summary": "2-sentence inspiring overview",
  "estimatedPricePerPerson": 1500,
  "days": [
    {
      "day": 1,
      "title": "Day Title",
      "description": "Detailed description emphasizing safety, comfort, and culture",
      "location": "Location Name",
      "activities": ["Activity 1", "Activity 2"]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      } else {
        throw new Error('Empty AI response');
      }
    } catch (error: any) {
      console.error('Error generating custom trip plan:', error);
      res.status(500).json({
        error: 'Failed to generate custom trip plan',
        message: error?.message || 'Internal Server Error'
      });
    }
  });

  // Chat Concierge API Endpoint
  app.post('/api/chat-concierge', async (req, res) => {
    try {
      const { message, history } = req.body;

      const ai = getGeminiClient();
      if (!ai) {
        // High quality fallback responses
        const lower = (message || '').toLowerCase();
        let reply = "Welcome to Unity Horizon Lanka! I am your 24/7 private concierge. How may I assist in planning your safe, sustainable, and unforgettable Sri Lanka journey?";

        if (lower.includes('lgbtq') || lower.includes('safe') || lower.includes('inclusion') || lower.includes('policy')) {
          reply = "At Unity Horizon Lanka, safety and inclusivity are our highest priorities. All our partner properties, chauffeur-guides, and local hosts undergo anti-discrimination and inclusive hospitality training. We guarantee a judgment-free, welcoming atmosphere for LGBTQ+ travelers, solo female travelers, and individuals needing physical accessibility.";
        } else if (lower.includes('package') || lower.includes('tour') || lower.includes('cost') || lower.includes('price')) {
          reply = "We offer 4 curated trending packages: Grand Ceylon Odyssey (14 Days - $1,850), Hill Country Trails (7 Days - $980), Tropical Beach Escape (10 Days - $1,420), Wild Ceylon & Heritage (8 Days - $1,250), as well as our flagship signature 'Unity & Diversity Island Experience' (8 Days - $2,150). Which one would you like to explore?";
        } else if (lower.includes('weather') || lower.includes('time') || lower.includes('when')) {
          reply = "Sri Lanka is a year-round paradise! The South and West coasts (Galle, Bentota, Colombo) and Hill Country are best from December to April. The East coast (Pasikudah, Trincomalee, Jaffna) enjoys prime weather from May to September.";
        }

        return res.json({
          reply,
          suggestedAction: lower.includes('package') ? { type: 'open_booking', label: 'Book a Tour' } : { type: 'open_custom', label: 'Custom Trip Builder' }
        });
      }

      const systemInstruction = `You are 'Asha', the senior travel concierge for Unity Horizon Lanka (www.unityhorizonlanka.lk).
Unity Horizon Lanka is a luxury, eco-certified travel agency specializing in Sri Lanka.
Brand pillars:
1. Safety & Inclusive Hospitality: Zero-discrimination policy, LGBTQ+ friendly, female traveler safe, full accessibility support.
2. Curated Private Tours: Luxury vehicles, English/multilingual chauffeurs, vetted boutique hotels.
3. Packages: Grand Ceylon Odyssey (14d - $1850), Hill Country Trails (7d - $980), Tropical Beach Escape (10d - $1420), Wild Ceylon & Heritage (8d - $1250), Signature Unity & Diversity Experience (8d - $2150).

Be warm, elegant, concise, professional, and directly helpful. Keep answers under 150 words.`;

      const formattedContents = [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...(history || []).map((h: any) => ({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: formattedContents
      });

      return res.json({
        reply: response.text || "I am glad to help you plan your journey to Sri Lanka! Feel free to ask about tour itineraries, custom trips, or our safety guidelines.",
      });
    } catch (error: any) {
      console.error('Error in chat concierge:', error);
      res.status(500).json({
        reply: "Our concierge team is temporarily busy. Please feel free to click 'Chat on WhatsApp' or explore our tour packages directly!",
      });
    }
  });

  // Vite development vs production static setup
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
    console.log(`Unity Horizon Lanka Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
