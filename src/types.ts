export interface Member {
  id: string;
  name: string;
  nameAr: string;
  email: string;
  phone: string;
  status: 'active' | 'expired' | 'pending';
  planType: 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'vip';
  startDate: string;
  endDate: string;
  paymentHistory: {
    id: string;
    amount: number;
    date: string;
    method: string;
  }[];
  attendanceLogs: string[]; // dates of workouts e.g., "2026-05-20"
  weightHistory: { date: string; weight: number; bodyFat: number; muscleMass: number }[];
  loggedWorkouts: { id: string; date: string; title: string; duration: number; notes: string }[];
  goals: string[];
}

export interface Trainer {
  id: string;
  name: string;
  nameAr: string;
  specialization: string;
  specializationAr: string;
  experience: string;
  experienceAr: string;
  certifications: string[];
  certificationsAr: string[];
  image: string;
  whatsapp: string;
  successRates: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  content: string;
  contentAr: string;
  category: 'nutrition' | 'training' | 'lifestyle' | 'announcements';
  categoryAr: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'gym' | 'equipment' | 'transformations' | 'events' | 'table-tennis';
  title: string;
  titleAr: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  planInterest: string;
  date: string;
  status: 'new' | 'contacted' | 'converted';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
