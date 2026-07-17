import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("⚠️ GEMINI_API_KEY environment variable is not configured. Falling back to Venture Sage simulator.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Venture Sage evaluation API
app.post("/api/evaluate", async (req, res) => {
  try {
    const { gateId, win, obstacle, nextMission } = req.body;

    if (!gateId || !win || !obstacle || !nextMission) {
      res.status(400).json({ error: "Missing required fields in gate briefing." });
      return;
    }

    const gateNames: Record<number, string> = {
      1: "Gate 1: Idea ➔ Validation",
      2: "Gate 2: Validation ➔ Revenue",
      3: "Gate 3: Revenue ➔ Sustainability",
    };

    const client = getGeminiClient();

    if (!client) {
      // Return a simulated high-quality response if Gemini is not set up
      setTimeout(() => {
        const stage = gateNames[gateId] || `Gate ${gateId}`;
        res.json({
          achievement: `🏆 Validation complete for ${stage}: "${win.substring(0, 80)}${win.length > 80 ? '...' : ''}". This demonstrates strong business momentum.`,
          risk: `⚠️ Analysis: "${obstacle.substring(0, 80)}${obstacle.length > 80 ? '...' : ''}". In this stage, a common pitfall is spending too much time optimizing before gathering direct market feedback.`,
          nextMission: `🚀 Calibrated Milestone: "${nextMission.substring(0, 80)}${nextMission.length > 80 ? '...' : ''}". Align your goals directly with active feedback cycles to maintain momentum.`,
          insight: `💡 Strategic Insight: True validation comes from real interactions and commitment. Keep talking directly to your target customers! You are ready to unlock the gateway.`,
          simulated: true
        });
      }, 1500);
      return;
    }

    const stage = gateNames[gateId] || `Gate ${gateId}`;

    const prompt = `
      You are the "Venture Sage" coach guiding an elite builder ("Fellow") through the Limitless Fellowship System.
      The Fellow is currently at the following stage of their strategic roadmap: ${stage}.

      They have submitted their gate briefing responses:
      - Biggest Win / Achievement: "${win}"
      - Obstacle / Blocker: "${obstacle}"
      - Next Target Milestone: "${nextMission}"

      Act as a brilliant, encouraging, and experienced venture partner. Review their answers with deep business acumen tailored to their stage:
      - For Gate 1 (Idea ➔ Validation): Focus on customer discovery, hypotheses testing, low-fidelity experiments, and avoiding confirmation bias.
      - For Gate 2 (Validation ➔ Revenue): Focus on value proposition, pitch alignment, pricing models, early-stage traction, and closing sales.
      - For Gate 3 (Revenue ➔ Sustainability): Focus on scalable operations, repeatable systems, unit economics, retention, and founder sanity/burnout.

      Structure your constructive response using the JSON schema provided. Provide encouraging but highly professional advice.
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the Venture Sage. Speak with clean, elegant, professional, encouraging business advisory tone mixed with high-performance coaching expertise. No mystical or medieval fantasy vocabulary.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            achievement: {
              type: Type.STRING,
              description: "A celebrating summary of their win, emphasizing the progress they've made at this stage (prefix with 🏆)"
            },
            risk: {
              type: Type.STRING,
              description: "A friendly analysis of the obstacle, outlining the key business/validation risk and how to avoid standard pitfalls (prefix with ⚠️)"
            },
            nextMission: {
              type: Type.STRING,
              description: "An actionable calibration or endorsement of their next mission goal, providing a clear first step (prefix with 🚀)"
            },
            insight: {
              type: Type.STRING,
              description: "One brilliant coaching insight or quote that inspires high-level clarity and founder mindset shifts (prefix with 💡)"
            }
          },
          required: ["achievement", "risk", "nextMission", "insight"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response received from Venture Sage.");
    }

    const parsedResult = JSON.parse(text.trim());
    res.json(parsedResult);

  } catch (error: any) {
    console.error("Venture Sage Error:", error);
    res.status(500).json({ error: error.message || "Failed to communicate with the Venture Sage." });
  }
});

// Configure Vite or Static files depending on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🏰 The Three Gates Challenge is running on http://localhost:${PORT}`);
  });
}

startServer();
