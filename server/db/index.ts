import fs from "fs";
import path from "path";
import { Member, Trainer, BlogPost, GalleryItem, Lead } from "../../src/types";

// Define DB directory path
const DB_DIR = path.join(process.cwd(), "data");

// Helper to ensure directory exists
function ensureDirExists() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

// Read/Write Generic files
function readJSONFile<T>(filename: string, defaultValue: T): T {
  ensureDirExists();
  const filePath = path.join(DB_DIR, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), "utf-8");
    return defaultValue;
  }
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch (error) {
    console.error(`Error reading database file: ${filename}`, error);
    return defaultValue;
  }
}

function writeJSONFile<T>(filename: string, data: T): void {
  ensureDirExists();
  const filePath = path.join(DB_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error(`Error writing database file: ${filename}`, error);
  }
}

// Initial Data Templates matching copy.ts
const INITIAL_MEMBERS: Member[] = [
  {
    id: "m1",
    name: "Mohamed El-Sawy",
    nameAr: "محمد الصاوي",
    email: "sawy.champion@gmail.com",
    phone: "201023456789",
    status: "active",
    planType: "quarterly",
    startDate: "2026-04-01",
    endDate: "2026-07-01",
    paymentHistory: [
      { id: "p1", amount: 1200, date: "2026-04-01", method: "InstaPay" }
    ],
    attendanceLogs: ["2026-05-10", "2026-05-12", "2026-05-15", "2026-05-18", "2026-05-20"],
    weightHistory: [
      { date: "2026-04-01", weight: 88, bodyFat: 24, muscleMass: 35 },
      { date: "2026-05-01", weight: 85, bodyFat: 21, muscleMass: 36.2 },
      { date: "2026-05-20", weight: 83.5, bodyFat: 19.5, muscleMass: 36.8 }
    ],
    loggedWorkouts: [
      { id: "w1", date: "2026-05-20", title: "Heavy Push Workout", duration: 75, notes: "Felt super strong, bench pressed 90kg for 6 reps!" }
    ],
    goals: ["Lose 5kg fat", "Reach 100kg Bench Press", "Attend 4 times a week"]
  },
  {
    id: "m2",
    name: "Sarah Hegazi",
    nameAr: "سارة حجازي",
    email: "sarah.hegazi5@outlook.com",
    phone: "201198765432",
    status: "active",
    planType: "monthly",
    startDate: "2026-05-10",
    endDate: "2026-06-10",
    paymentHistory: [
      { id: "p2", amount: 500, date: "2026-05-10", method: "Vodafone Cash" }
    ],
    attendanceLogs: ["2026-05-11", "2026-05-13", "2026-05-16", "2026-05-19"],
    weightHistory: [
      { date: "2026-05-10", weight: 68, bodyFat: 28, muscleMass: 22 }
    ],
    loggedWorkouts: [
      { id: "w2", date: "2026-05-19", title: "Full Body Burner", duration: 60, notes: "Completed Yasmin's metabolic routine." }
    ],
    goals: ["Increase metabolic capacity", "Tone shoulder line"]
  },
  {
    id: "m3",
    name: "Yasser Abdelhady",
    nameAr: "ياسر عبد الهادي",
    email: "yasser.hady@company.eg",
    phone: "201211112222",
    status: "expired",
    planType: "annual",
    startDate: "2025-05-01",
    endDate: "2026-05-01",
    paymentHistory: [
      { id: "p3", amount: 3500, date: "2025-05-01", method: "Cash" }
    ],
    attendanceLogs: ["2025-06-01", "2025-08-10"],
    weightHistory: [{ date: "2025-05-01", weight: 105, bodyFat: 32, muscleMass: 38 }],
    loggedWorkouts: [],
    goals: ["Lower visceral fat"]
  }
];

const INITIAL_TRAINERS: Trainer[] = [
  {
    id: "t1",
    name: "Captain Sherif 'The Beast' Osman",
    nameAr: "كابتن شريف عثمان (الوحش)",
    specialization: "Pro Bodybuilding & Master Nutrition",
    specializationAr: "كمال الأجسام الاحترافي وتخطيط التغذية",
    experience: "12 Years in Elite Cairo Athletics",
    experienceAr: "١٢ عاماً في تدريب أبطال القاهرة",
    certifications: ["IFBB Pro Card certified", "ASCM Nutrition Specialist"],
    certificationsAr: ["شهادة مدرب كمال أجسام IFBB", "أخصائي تغذية رياضية ASCM"],
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&auto=format&fit=crop&q=80",
    whatsapp: "+201006216301",
    successRates: "94% transformation rate"
  },
  {
    id: "t2",
    name: "Coach Yasmin El-Attar",
    nameAr: "كوتش ياسمين العطار",
    specialization: "Women's Tone, Metabolic Burn & Cardio",
    specializationAr: "تنسيق القوام للسيدات، حرق الدهون واللياقة",
    experience: "8 Years of specialized body transformations",
    experienceAr: "٨ سنوات من الإنجاز وتحويل قوام السيدات",
    certifications: ["REPs level 3 trainer", "Certified Pilates Specialist"],
    certificationsAr: ["شهادة REPs للمستوى الثالث للياقة", "مدرب بيلاتس معتمد"],
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&auto=format&fit=crop&q=80",
    whatsapp: "+201006216301",
    successRates: "180+ success stories Cairo"
  },
  {
    id: "t3",
    name: "Captain Ahmed 'Hulk' Ramzy",
    nameAr: "كابتن أحمد رمزي (هالك)",
    specialization: "Powerlifting & Tactical Strength Conditioning",
    specializationAr: "باورليفتنج والتحمل البدني الشاق والفتنس",
    experience: "10 Years of raw strength training",
    experienceAr: "١٠ سنوات في تدريب القوة والباورليفتنج",
    certifications: ["International Power Trainer", "Certified Kettlebell Instructor"],
    certificationsAr: ["شهادة القوة البدنية الدولية", "مدرب Kettlebell معتمد"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80",
    whatsapp: "+201006216301",
    successRates: "Cairo Heavyweight Bench champion"
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "How to safely scale your bench press as an Egyptian student",
    titleAr: "إزاي كطالب تزيد من قوتك في البنش بريس بميزانية محدودة؟",
    summary: "A breakdown of diet options, cheap local protein like eggs and cottage cheese, and recovery tips on a budget.",
    summaryAr: "دليل كامل لأفضل مصادر البروتين المحلية الرخيصة زي البيض والجبنة القريش لزيادة قوتك بأقل تكلفة ممكنة.",
    content: "Building muscle doesn't require importing expensive supplements. Look no further than local Egyptian Egyptian supermarkets: boiled eggs, fresh cottage cheese (Gibna Qareesh), oats, and local dates provide incredible energy before lifting heavy iron. Train with high volume and utilize progressive overload safely inside Gym Tech with our 24/7 heavy dumbbells.",
    contentAr: "بناء العضلات وزيادة قوتك البدنية مش محتاج تشتري مكملات مستوردة غالية. السوبرماركت المصري والأسواق الشعبية مليانة بدائل جبارة: الجبنة القريش غنية جداً بالكازين بطيء الامتصاص، البيض المسلوق هو المعيار الذهبي للبروتين، والبلح والتمر بيدي طاقة رهيبة قبل التمرين. حافظ على زيادة الوزن التدريجية في صالة جيم تك مع أوزان الدنابل الثقيلة والمدربين هيساعدوك تظبط التكنيك دايماً.",
    category: "training",
    categoryAr: "تمرين وقوة",
    author: "Capt. Sherif Osman",
    date: "2026-05-18",
    readTime: "4 mins read",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "b2",
    title: "The Ultimate Fat Burning Protocol with Gym Tech Cardio",
    titleAr: "أقوى بروتوكول للتخلص من الكرش وحرق الدهون العنيدة",
    summary: "Learn how to utilize HIIT on our pro treadmills to maximize metabolic output safely.",
    summaryAr: "اتعلم إزاي تطبق نظام الكارديو المتقطع لزيادة الحرق طوال اليوم بأحدث المشايات المتوفرة بالجيم.",
    content: "High Intensity Interval Training (HIIT) on our pro treadmills combined with strength training is the fastest way to melt visceral fat. Warm up for 5 minutes, then shift between 1 minute of maximum sprint and 1.5 minutes of brisk walking. Repeat this for 15-20 minutes, 3 times a week. Combined with Gym Tech's customized diet plans, success is guaranteed.",
    contentAr: "الكارديو عالي الشدة HIIT هو أسرع طريقة لحرق دهون البطن والخصر. ابدأ بـ ٥ دقائق تسخين، بعدين بدل بين دقيقة جري بأقصى سرعة ودقيقة ونص مشي سريع، كرر الموضوع ده لمدة ٢٠ دقيقة ٣ مرات في الأسبوع بعد تمرين الحديد. ده هيخلي جسمك فرن لحرق الدهون حتى وأنت نايم في البيت.",
    category: "nutrition",
    categoryAr: "تخسيس وتغذية",
    author: "Coach Yasmin El-Attar",
    date: "2026-05-15",
    readTime: "5 mins read",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80"
  }
];

const INITIAL_GALLERY: GalleryItem[] = [
  { id: "g1", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80", category: "gym", title: "Spacious Training Zone", titleAr: "صالة التدريب الواسعة" },
  { id: "g2", url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80", category: "equipment", title: "Our Heavy Duty Dumbell Section", titleAr: "أوزان الدنابل والحديد الحرة" },
  { id: "g3", url: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&auto=format&fit=crop&q=80", category: "transformations", title: "Muscle Transformation Story", titleAr: "تحول بطل حقيقي بناء عضلات" },
  { id: "g4", url: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?w=800&auto=format&fit=crop&q=80", category: "events", title: "Community Events & Lifting Battles", titleAr: "تحديات وفعاليات مجتمع صالة جيم تك" },
  { id: "g5", url: "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?w=800&auto=format&fit=crop&q=80", category: "table-tennis", title: "Table Tennis Area", titleAr: "منطقة تنس الطاولة الفاخرة" }
];

const INITIAL_LEADS: Lead[] = [
  { id: "l1", name: "Karim Roushdy", phone: "201088887777", planInterest: "3 Months", date: "2026-05-20", status: "new" },
  { id: "l2", name: "Mayar Refaat", phone: "201144445555", planInterest: "Monthly", date: "2026-05-19", status: "contacted" }
];

// Database CRUD Export definitions
export const db = {
  getMembers: () => readJSONFile<Member[]>("members.json", INITIAL_MEMBERS),
  saveMembers: (data: Member[]) => writeJSONFile<Member[]>("members.json", data),

  getTrainers: () => readJSONFile<Trainer[]>("trainers.json", INITIAL_TRAINERS),
  saveTrainers: (data: Trainer[]) => writeJSONFile<Trainer[]>("trainers.json", data),

  getBlogs: () => readJSONFile<BlogPost[]>("blogs.json", INITIAL_BLOGS),
  saveBlogs: (data: BlogPost[]) => writeJSONFile<BlogPost[]>("blogs.json", data),

  getGallery: () => readJSONFile<GalleryItem[]>("gallery.json", INITIAL_GALLERY),
  saveGallery: (data: GalleryItem[]) => writeJSONFile<GalleryItem[]>("gallery.json", data),

  getLeads: () => readJSONFile<Lead[]>("leads.json", INITIAL_LEADS),
  saveLeads: (data: Lead[]) => writeJSONFile<Lead[]>("leads.json", data),
};
