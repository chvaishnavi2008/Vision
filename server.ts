import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // Initialize Gemini API Client safely (lazy or wrapped)
  let ai: GoogleGenAI | null = null;
  try {
    const key = process.env.GEMINI_API_KEY;
    if (key && !key.includes("MY_GEMINI") && key !== "") {
      ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  } catch (err) {
    console.error("Failed to initialize Google GenAI Client:", err);
  }

  // API router for chatbot assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!ai) {
        return res.json({
          text: "Welcome to YourVision! I am your AI Eyewear Styling Concierge. Custom recommendations: Our signature 'Spectre Dark' or 'Aurora Glass' frames are excellent fits for oval and square face structures. (Demo mode: Connect your Gemini API Key in Settings to enable real-time generation!)",
        });
      }

      // Format conversation for Gemini
      const systemInstruction = 
        "You are YourVision's premium AI digital stylist and luxury eyewear concierge. " +
        "You help clients find the perfect frames based on face shapes, premium materials (titanium, acetate), light protection, and styles. " +
        "Keep your solutions helpful, brief, sophisticated, and brand-focused. Do not mention your limits, say you are live in our modern salon.";

      let prompt = message;
      if (history && history.length > 0) {
        const historyText = history
          .map((h: any) => `${h.role === "user" ? "Client" : "Stylist"}: ${h.text}`)
          .join("\n");
        prompt = `${systemInstruction}\n\nClient Conversation History:\n${historyText}\nClient: ${message}\nStylist:`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I was unable to find the perfect phrasing. Let me recommend trying our Virtual Try-On tool to find your visual pairing!";
      res.json({ text: reply });
    } catch (error: any) {
      console.error("Server API Chatbot Error:", error);
      res.json({
        text: "I am temporarily operating in localized luxury model. Our high-fidelity recommendations are: try the 'Nova Carbon' frames which are extremely lightweight (12g) and look magnificent on round facial structures. Let me know if you would like to book a styling session!",
      });
    }
  });

  // Support health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Resolve the static files directory robustly in an ES Module context
    let distPath = path.join(process.cwd(), "dist");
    try {
      const metaDir = (import.meta as any).dirname;
      if (metaDir) {
        distPath = metaDir.endsWith("dist") || metaDir.endsWith("dist/") ? metaDir : path.join(metaDir, "dist");
      } else if (import.meta.url) {
        const { fileURLToPath } = await import("url");
        const filename = fileURLToPath(import.meta.url);
        const dirname = path.dirname(filename);
        distPath = dirname.endsWith("dist") || dirname.endsWith("dist/") ? dirname : path.join(dirname, "dist");
      }
    } catch (e) {
      console.warn("Utilizing standard process.cwd() path resolution.");
    }

    console.log(`[Production] Serving static files from: ${distPath}`);
    app.use(express.static(distPath));
    // Serve index.html or SPA catch-all
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`YourVision Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical error starting server:", err);
});
