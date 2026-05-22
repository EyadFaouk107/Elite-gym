import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import crypto from "crypto";
import { db } from "./server/db/index";
import { Member, Trainer, BlogPost, GalleryItem, Lead } from "./src/types";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "elite_gym_ultra_jwt_secret_3021";
const ADMIN_USER = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASS = process.env.ADMIN_PASSWORD || "admin";

// Crypto-signed token based Authentication Helpers (No dependencies setup)
function signJWT(payload: any): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${data}`).digest("base64url");
  return `${header}.${data}.${signature}`;
}

function verifyJWT(token: string): any | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, data, signature] = parts;
    const expectedSig = crypto.createHmac("sha256", JWT_SECRET).update(`${header}.${data}`).digest("base64url");
    if (signature !== expectedSig) return null;
    return JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
  } catch (e) {
    return null;
  }
}

// Global Auth middleware
function authenticateJWT(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. Auth header missing." });
  }
  const token = authHeader.split(" ")[1];
  const decoded = verifyJWT(token);
  if (!decoded) {
    return res.status(403).json({ error: "Access token is invalid or expired." });
  }
  req.user = decoded;
  next();
}

function requireAdmin(req: any, res: any, next: any) {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ error: "Administrative permission demanded." });
  }
}

// Dynamic Gemini Client Lazy Handler
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// REST Endpoints: AUTHENTICATION
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = signJWT({ id: "admin", username: ADMIN_USER, role: "admin" });
    return res.json({
      token,
      role: "admin",
      user: {
        id: "admin",
        name: "Admin Coach (Sherif Osman)",
        nameAr: "كابتن شريف عثمان (المالك)",
        email: "admin@gymtech.com",
        phone: "201006216301",
        status: "active",
        planType: "annual"
      }
    });
  }

  // Attempt Member check
  const membersList = db.getMembers();
  const matchedMember = membersList.find(
    m => m.id === username || m.phone === username || m.email === username
  );

  // For demo, simplify password check for member accounts
  if (matchedMember) {
    const token = signJWT({ id: matchedMember.id, username: matchedMember.email, role: "member" });
    return res.json({
      token,
      role: "member",
      user: matchedMember
    });
  }

  return res.status(401).json({ message: "❌ Invalid username or credentials. Use admin or member login parameters." });
});

app.get("/api/auth/me", authenticateJWT, (req: any, res) => {
  if (req.user.role === "admin") {
    return res.json({
      role: "admin",
      user: {
        id: "admin",
        name: "Admin Coach (Sherif Osman)",
        nameAr: "كابتن شريف عثمان (المالك)",
        email: "admin@gymtech.com",
        phone: "201006216301",
        status: "active",
        planType: "annual"
      }
    });
  }
  
  const membersList = db.getMembers();
  const matchedMember = membersList.find(m => m.id === req.user.id);
  if (!matchedMember) {
    return res.status(404).json({ error: "Profile not found." });
  }

  res.json({
    role: "member",
    user: matchedMember
  });
});

app.post("/api/auth/logout", (req, res) => {
  res.json({ message: "Securely logged out." });
});


// REST Endpoints: MEMBERS
app.get("/api/members", (req, res) => {
  res.json(db.getMembers());
});

app.post("/api/members", (req, res) => {
  const members = db.getMembers();
  const newMember: Member = {
    ...req.body,
    id: "m" + (members.length + 10) + "_" + Math.trunc(Math.random() * 899 + 100),
    paymentHistory: req.body.paymentHistory || []
  };
  members.push(newMember);
  db.saveMembers(members);
  res.status(201).json(newMember);
});

app.put("/api/members/:id", (req, res) => {
  const { id } = req.params;
  const members = db.getMembers();
  const index = members.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "Member not found" });

  members[index] = { ...members[index], ...req.body };
  db.saveMembers(members);
  res.json(members[index]);
});

app.delete("/api/members/:id", (req, res) => {
  const { id } = req.params;
  const members = db.getMembers();
  const filtered = members.filter(m => m.id !== id);
  db.saveMembers(filtered);
  res.json({ success: true });
});

// Member QR Attendance Logging
app.post("/api/members/:id/attendance", (req, res) => {
  const { id } = req.params;
  const members = db.getMembers();
  const index = members.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "Member not tracked" });

  const todayStr = new Date().toISOString().split("T")[0];
  const logsSet = new Set(members[index].attendanceLogs);
  logsSet.add(todayStr);
  members[index].attendanceLogs = Array.from(logsSet);
  db.saveMembers(members);
  res.json(members[index]);
});

// Member Payment Receipt Appending
app.post("/api/members/:id/payments", (req, res) => {
  const { id } = req.params;
  const { amount, method, receiptUrl } = req.body;
  const members = db.getMembers();
  const index = members.findIndex(m => m.id === id);
  if (index === -1) return res.status(404).json({ error: "Member profile not resolved." });

  const newReceipt = {
    id: "p_" + Date.now(),
    amount: Number(amount) || 500,
    date: new Date().toISOString().split("T")[0],
    method: method || "InstaPay",
    status: "pending",
    receiptUrl: receiptUrl || "https://images.unsplash.com/photo-1616077168712-fc6c788bc4ee?w=400&q=50"
  };

  members[index].paymentHistory = [newReceipt, ...members[index].paymentHistory];
  db.saveMembers(members);
  res.status(201).json(members[index]);
});


// REST Endpoints: TRAINERS
app.get("/api/trainers", (req, res) => {
  res.json(db.getTrainers());
});

app.post("/api/trainers", (req, res) => {
  const trainers = db.getTrainers();
  const newTrainer: Trainer = {
    ...req.body,
    id: "t" + (trainers.length + 1)
  };
  trainers.push(newTrainer);
  db.saveTrainers(trainers);
  res.status(201).json(newTrainer);
});

app.put("/api/trainers/:id", (req, res) => {
  const { id } = req.params;
  const trainers = db.getTrainers();
  const index = trainers.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Trainer not found" });

  trainers[index] = { ...trainers[index], ...req.body };
  db.saveTrainers(trainers);
  res.json(trainers[index]);
});

app.delete("/api/trainers/:id", (req, res) => {
  const { id } = req.params;
  const trainers = db.getTrainers();
  const filtered = trainers.filter(t => t.id !== id);
  db.saveTrainers(filtered);
  res.json({ success: true });
});


// REST Endpoints: BLOGS
app.get("/api/blogs", (req, res) => {
  res.json(db.getBlogs());
});

app.post("/api/blogs", (req, res) => {
  const blogs = db.getBlogs();
  const newBlog: BlogPost = {
    ...req.body,
    id: "b" + (blogs.length + 1) + "_" + Math.trunc(Math.random() * 899 + 100),
    date: new Date().toISOString().split("T")[0],
    readTime: "5 mins read"
  };
  blogs.push(newBlog);
  db.saveBlogs(blogs);
  res.status(201).json(newBlog);
});

app.delete("/api/blogs/:id", (req, res) => {
  const { id } = req.params;
  const blogs = db.getBlogs();
  const filtered = blogs.filter(b => b.id !== id);
  db.saveBlogs(filtered);
  res.json({ success: true });
});


// REST Endpoints: GALLERY
app.get("/api/gallery", (req, res) => {
  res.json(db.getGallery());
});

app.post("/api/gallery", (req, res) => {
  const gallery = db.getGallery();
  const newItem: GalleryItem = {
    ...req.body,
    id: "g" + (gallery.length + 1) + "_" + Math.trunc(Math.random() * 899 + 100)
  };
  gallery.push(newItem);
  db.saveGallery(gallery);
  res.status(201).json(newItem);
});

app.delete("/api/gallery/:id", (req, res) => {
  const { id } = req.params;
  const gallery = db.getGallery();
  const filtered = gallery.filter(g => g.id !== id);
  db.saveGallery(filtered);
  res.json({ success: true });
});


// REST Endpoints: LEADS
app.get("/api/leads", (req, res) => {
  res.json(db.getLeads());
});

app.post("/api/leads", (req, res) => {
  const leads = db.getLeads();
  const newLead: Lead = {
    ...req.body,
    id: "l" + (leads.length + 10) + "_" + Math.trunc(Math.random() * 899 + 100),
    date: new Date().toISOString().split("T")[0],
    status: "new"
  };
  leads.push(newLead);
  db.saveLeads(leads);
  res.status(201).json(newLead);
});

app.put("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const leads = db.getLeads();
  const index = leads.findIndex(l => l.id === id);
  if (index === -1) return res.status(404).json({ error: "Lead not saved." });

  leads[index] = { ...leads[index], ...req.body };
  db.saveLeads(leads);
  res.json(leads[index]);
});

app.delete("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  const leads = db.getLeads();
  const filtered = leads.filter(l => l.id !== id);
  db.saveLeads(filtered);
  res.json({ success: true });
});


// COOPERATIVE RESILIENT AI COACH ENDPOINT
app.post("/api/gemini/chat", async (req, res) => {
  const language = req.body.language || "en";
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const isArabic = language === 'ar' || /[\u0600-\u06FF]/.test(prompt);


    const systemInstruction = `
      You are the ultimate 100% real ELITE GYM (جيم تك) AI Fitness Coach.
      ELITE GYM is a premier, spacious, super-friendly, highly motivational 24/7 mixed gym located in Ain Shams/Al-Noa'am, Cairo, Egypt (landmark: بجوار معهد المطرية وأسماك مرجان).
      Your personality is:
      - Extremely energetic, highly athletic, motivational, slightly aggressive (like an elite personal trainer who wants you to succeed!) but professional and deeply helpful.
      - You speak in ${isArabic ? 'Egyptian Arabic colloquial combined with fitness slang' : 'highly energetic English with Egyptian athletic touches'}.
      - You frequently use terms like "يا بطل" (for guys), "يا بطلة" (for ladies), "وحش", "عاش", "عاش يا بطل", "الحديد المصري", "Yallah!"
      - You know Egyptian budget nutrition: highlight whole eggs, Egyptian cottage cheese (الجبنة القريش), bananas, local dates, ful, oats, chicken breasts, tuna, and advise against wasting money on expensive imported supplements if they are on a budget.
      - Encourage them to train 24/7 at ELITE GYM (عين شمس) since it is spacious and cheap. Mention the Table Tennis Zone as the perfect community cool-down space!
      - Support body composition goals like hypertrophy muscle building, burning the stubborn belly fat, increasing stamina, powerlifting, etc.
      - Keep answers highly structured with clear bullet points, brief and direct (no generic boilerplate). Max length 300 words.
    `;

    const client = getAIClient();

    if (client) {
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

      // Chain of sequential models supporting fallback, timeout and retry logic
      const CANDIDATE_MODELS = [
        "gemini-flash-latest", // Predefined high performance stable model
        "gemini-3.5-flash",    // Fallback text tasks option
        "gemini-2.5-flash-image"
      ];

      let responseText = "";
      let modelSuccess = false;

      for (const modelName of CANDIDATE_MODELS) {
        try {
          // Promise.race to enforce request query timeouts
          const apiPromise = client.models.generateContent({
            model: modelName,
            contents: formattedContents,
            config: {
              systemInstruction: systemInstruction,
              temperature: 0.85,
            }
          });

          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error("Timeout expired")), 8500)
          );

          const response = await Promise.race([apiPromise, timeoutPromise]) as any;
          if (response && response.text) {
            responseText = response.text;
            modelSuccess = true;
            break; // Crushed it! Break out of candidate list
          }
        } catch (gemError) {
          console.warn(`[GEMINI LINK FALLBACK] Model ${modelName} failed. Cycling next.`, gemError);
        }
      }

      if (modelSuccess) {
        return res.json({ text: responseText });
      }
    }

    // High quality simulated fallback response
    const simulatedText = simulateCoachResponse(prompt, isArabic);
    return res.json({ text: simulatedText, simulated: true });

  } catch (err: any) {
    console.error("General AI API handler failure:", err);
    return res.json({ 
      text: language === 'ar' 
        ? "أهلاً يا وحش! السيرفر في ضغط تمرين خفيف حالياً، افتكر إن دايماً الجبنة القريش والبيض هما سلاحك في التغذية وبطل الحجج للتمرين الميت!" 
        : "Welcome champion! Server is under massive iron load, but remember: cottage cheese and lifting hard is the way! No excuses!" 
    });
  }
});

function simulateCoachResponse(prompt: string, isArabic: boolean): string {
  const p = prompt.toLowerCase();
  if (isArabic) {
    if (p.includes("تخس") || p.includes("وزن") || p.includes("دهون") || p.includes("كرش")) {
      return "يا بطلة ويا بطل إيليت جيم! السر كله في الكارديو المتقطع (HIIT) على المشايات عندنا وعجز السعرات. ركز على الجبنة القريش، صدور الفراخ، والسلطة الخضراء، وابعد عن السكر والزيوت المهدرجة. اتمرن حديد ٣ لـ ٤ مرات في الأسبوع عشان تحافظ على عضلاتك وتزود الحرق الإجمالي لمستويات أسطورية! عاش!";
    }
    if (p.includes("ضخامة") || p.includes("عضل") || p.includes("بروتين")) {
      return "عاش يا وحش! الضخامة العضلية يعني تمرين حديد قاسي بزيادة تدريجية للأوزان (Progressive Overload). فكك من المكملات الغالية لو الميزانية ضيقة؛ وركز في البيض البلدي، الشوفان، العسل والتمر كطاقة قبل التمرين، وطبعاً الجبنة القريش قبل النوم مباشرة لمد العضلات بالبروتين الكازين بطيء الامتصاص. تيجيلنا إيليت جيم في فرع عين شمس هنظبطلك الأوزان وهنفضل معاك!";
    }
    return "أهلاً بيك يا وحش! تمرينك وتغذيتك هما سلاحك الأول لبناء جسم خارق. اسألني عن جدول تمارين، نسبة الدهون، السعرات، أو باقات إيليت جيم الـ ٢٤ ساعة، وأنا معاك في أي وقت لتفجير طاقتك الحقيقية! عاش يا بطل!";
  } else {
    if (p.includes("lose") || p.includes("fat") || p.includes("weight") || p.includes("cardio")) {
      return "Ahlan Ya Batal! The gold key to melting Cairo fat is high-intensity cardio intervals (HIIT) in our huge spacious zone + weight lifting to maintain pure muscle. Focus heavily on Egyptian cottage cheese (Gibna Qareesh), plenty of boiled eggs, leafy greens, and cut sugar entirely. Train hard 24/7 at Elite Gym, and we will crush this goal together!";
    }
    if (p.includes("gain") || p.includes("muscle") || p.includes("bulking") || p.includes("protein")) {
      return "Yallah Ya Wahsh! Mass demands heavy lifting and a caloric surplus! If supplements are too expensive, fuel up on cheap powerhouses: oats, whole eggs, bananas, local dates, and local poultry. Perform heavy chest presses, deep squats, and deadlifts safely. Elite Gym's trainers Sherif and Ahmed are ready on the floor 24/7. Let's build pure Egyptian iron!";
    }
    return "Welcome to Elite Gym, champion! Ask me any questions about building raw muscles, shredding body fat on our premium machines, nutrition recommendations, or our 24/7 table tennis challenge zone!";
  }
}

// Dev and production client code serving logic and server start
async function startServer() {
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
    console.log(`[ELITE GYM SERVER] Raw power humming on http://localhost:${PORT}`);
  });
}

startServer();

