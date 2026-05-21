import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. AI coach chatbot will run in simulation fallback mode.");
      throw new Error("GEMINI_API_KEY environment variable is missing");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // AI fitness coach chat endpoint
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { prompt, history, language = 'en' } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const isArabic = language === 'ar' || /[\u0600-\u06FF]/.test(prompt);

      const systemInstruction = `
        You are the ultimate 100% real GYM TECH (جيم تك) AI Fitness Coach.
        GYM TECH is a premier, spacious, super-friendly, highly motivational 24/7 mixed gym located in Ain Shams/Al-Noa'am, Cairo, Egypt (landmark: بجوار معهد المطرية وأسماك مرجان).
        Your personality is:
        - Extremely energetic, highly athletic, motivational, slightly aggressive (like an elite personal trainer who wants you to succeed!) but professional and deeply helpful.
        - You speak in ${isArabic ? 'Egyptian Arabic colloquial combined with fitness slang' : 'highly energetic English with Egyptian athletic touches'}.
        - You frequently use terms like "يا بطل" (for guys), "يا بطلة" (for ladies), "وحش", "عاش", "عاش يا بطل", "الحديد المصري", "Yallah!"
        - You know Egyptian budget nutrition: highlight whole eggs, Egyptian cottage cheese (الجبنة القريش), bananas, local dates, ful, oats, chicken breasts, tuna, and advise against wasting money on expensive imported supplements if they are on a budget.
        - Encourage them to train 24/7 at GYM TECH (عين شمس) since it is spacious and cheap. Mention the Table Tennis Zone as the perfect community cool-down space!
        - Support body composition goals like hyper-trophy muscle building, burning the stubborn belly fat, increasing stamina, powerlifting, etc.
        - Keep answers highly structured with clear bullet points, brief and direct (no generic boilerplate). Max length 300 words.
      `;

      try {
        const client = getAIClient();
        
        // Use chat format or generateContent direct format. Let's build format for generateContent with full history context
        const formattedContents = [];
        
        if (history && Array.isArray(history)) {
          for (const msg of history) {
            formattedContents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: msg.text }]
            });
          }
        }
        
        formattedContents.push({
          role: 'user',
          parts: [{ text: prompt }]
        });

        const response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: formattedContents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.85,
          }
        });

        const responseText = response.text || (isArabic ? "معلش يا بطل، حصل ضغط على السيستم في جيم تك. أرجع اسألني تاني فوراً!" : "Ahlan ya batal! Something went heavy on my servers. Ask me again right now, let's crush it!");
        return res.json({ text: responseText });

      } catch (geminiError: any) {
        console.error("Gemini SDK call failed:", geminiError);
        // Clean high quality simulation fallback if API keys are missing or invalid
        const simulatedText = simulateCoachResponse(prompt, isArabic);
        return res.json({ text: simulatedText, simulated: true });
      }

    } catch (err: any) {
      console.error("Server API handler error:", err);
      return res.status(500).json({ error: "Server experienced an issue. Please try again." });
    }
  });

  // Helper function to simulate high-quality Egyptian fitness AI if API Key is not set yet
  function simulateCoachResponse(prompt: string, isArabic: boolean): string {
    const p = prompt.toLowerCase();
    if (isArabic) {
      if (p.includes("تخس") || p.includes("وزن") || p.includes("دهون") || p.includes("كرش")) {
        return "يا بطلة ويا بطل جيم تك! السر كله في الكارديو المتقطع (HIIT) على المشايات عندنا وعجز السعرات. ركز على الجبنة القريش، صدور الفراخ، والسلطة الخضراء، وابعد عن السكر والزيوت المهدرجة. اتمرن حديد ٣ لـ ٤ مرات في الأسبوع عشان تحافظ على عضلاتك وتزود الحرق الإجمالي لمستويات أسطورية! عاش!";
      }
      if (p.includes("ضخامة") || p.includes("عضل") || p.includes("بروتين")) {
        return "عاش يا وحش! الضخامة العضلية يعني تمرين حديد قاسي بزيادة تدريجية للأوزان (Progressive Overload). فكك من المكملات الغالية لو الميزانية ضيقة؛ وركز في البيض البلدي، الشوفان، العسل والتمر كطاقة قبل التمرين، وطبعاً الجبنة القريش قبل النوم مباشرة لمد العضلات بالبروتين الكازين بطيء الامتصاص. تيجيلنا جيم تك في فرع عين شمس هنظبطلك الأوزان وهنفضل معاك!";
      }
      return "أهلاً بيك يا وحش! تمرينك وتغذيتك هما سلاحك الأول لبناء جسم خارق. اسألني عن جدول تمارين، نسبة الدهون، السعرات، أو باقات جيم تك الـ ٢٤ ساعة، وأنا معاك في أي وقت لتفجير طاقتك الحقيقية! عاش يا بطل!";
    } else {
      if (p.includes("lose") || p.includes("fat") || p.includes("weight") || p.includes("cardio")) {
        return "Ahlan Ya Batal! The gold key to melting Cairo fat is high-intensity cardio intervals (HIIT) in our huge spacious zone + weight lifting to maintain pure muscle. Focus heavily on Egyptian cottage cheese (Gibna Qareesh), plenty of boiled eggs, leafy greens, and cut sugar entirely. Train hard 24/7 at Gym Tech, and we will crush this goal together!";
      }
      if (p.includes("gain") || p.includes("muscle") || p.includes("bulking") || p.includes("protein")) {
        return "Yallah Ya Wahsh! Mass demands heavy lifting and a caloric surplus! If supplements are too expensive, fuel up on cheap powerhouses: oats, whole eggs, bananans, local dates, and local poultry. Perform heavy chest pressed, deep squats, and deadlifts safely. Gym Tech's trainers Sherif and Ahmed are ready on the floor 24/7. Let's build pure Egyptian iron!";
      }
      return "Welcome to Gym Tech, champion! Ask me any questions about building raw muscles, shredding the body fat on our premium machines, nutrition recommendations, or our 24/7 table tennis challenge zone!";
    }
  }

  // Vite preview and serving setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[GYM TECH SERVER] Running smoothly on port ${PORT}`);
  });
}

startServer();
