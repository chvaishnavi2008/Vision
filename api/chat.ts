import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GoogleGenAI } from "@google/genai";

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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method Not Allowed" });
    return;
  }

  try {
    const { message, history } = req.body;

    if (!ai) {
      res.json({
        text: "Welcome to YourVision! I am your AI Eyewear Styling Concierge. Custom recommendations: Our signature 'Spectre Dark' or 'Aurora Glass' frames are excellent fits for oval and square face structures. (Demo mode: Connect your Gemini API Key in Settings to enable real-time generation!)",
      });
      return;
    }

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
}
