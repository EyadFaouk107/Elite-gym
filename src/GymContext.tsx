import React, { createContext, useContext, useState, useEffect } from "react";
import { Member, Trainer, BlogPost, GalleryItem, Lead, ChatMessage } from "./types";
import { initialTrainers, initialBlogs, initialGallery } from "./copy";

interface GymContextType {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Auth state
  currentUser: Member | null;
  setCurrentUser: (user: Member | null) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  
  // Global simulated database
  members: Member[];
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  
  trainers: Trainer[];
  addTrainer: (trainer: Omit<Trainer, 'id'>) => void;
  updateTrainer: (id: string, trainer: Partial<Trainer>) => void;
  deleteTrainer: (id: string) => void;
  
  blogs: BlogPost[];
  addBlog: (blog: Omit<BlogPost, 'id'>) => void;
  updateBlog: (id: string, blog: Partial<BlogPost>) => void;
  deleteBlog: (id: string) => void;
  
  gallery: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  
  leads: Lead[];
  addLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;

  // Utilities
  logAttendance: (memberId: string) => void;
  login: (user: Member) => void;
  logout: () => void;
  setAdminMode: (adminMode: boolean) => void;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

const initialMembers: Member[] = [
  {
    id: "m1",
    name: "Mohamed El-Sawy",
    nameAr: "محمد الصاوي",
    email: "sawy.champion@gmail.com",
    phone: "201023456789",
    status: 'active',
    planType: 'quarterly',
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
    status: 'active',
    planType: 'monthly',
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
    status: 'expired',
    planType: 'annual',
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

const initialLeads: Lead[] = [
  { id: "l1", name: "Karim Roushdy", phone: "201088887777", planInterest: "3 Months", date: "2026-05-20", status: "new" },
  { id: "l2", name: "Mayar Refaat", phone: "201144445555", planInterest: "Monthly", date: "2026-05-19", status: "contacted" }
];

export const GymProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'ar'>('ar'); // Default to Arabic for native branding
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<Member | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // States with Local Mock DB
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem("gt_members");
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [trainers, setTrainers] = useState<Trainer[]>(() => {
    const saved = localStorage.getItem("gt_trainers");
    return saved ? JSON.parse(saved) : initialTrainers;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem("gt_blogs");
    return saved ? JSON.parse(saved) : initialBlogs;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem("gt_gallery");
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem("gt_leads");
    return saved ? JSON.parse(saved) : initialLeads;
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("gt_members", JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem("gt_trainers", JSON.stringify(trainers));
  }, [trainers]);

  useEffect(() => {
    localStorage.setItem("gt_blogs", JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem("gt_gallery", JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem("gt_leads", JSON.stringify(leads));
  }, [leads]);

  // If a member logs in, let's keep their context sync'd up
  useEffect(() => {
    if (currentUser) {
      const fresh = members.find(m => m.id === currentUser.id);
      if (fresh) {
        setCurrentUser(fresh);
      }
    }
  }, [members]);

  // CRUD Operations
  const addMember = (m: Omit<Member, 'id'>) => {
    const id = "m_" + Date.now();
    setMembers(prev => [...prev, { ...m, id }]);
  };

  const updateMember = (id: string, updated: Partial<Member>) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updated } : m));
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  const addTrainer = (t: Omit<Trainer, 'id'>) => {
    const id = "t_" + Date.now();
    setTrainers(prev => [...prev, { ...t, id }]);
  };

  const updateTrainer = (id: string, updated: Partial<Trainer>) => {
    setTrainers(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  const deleteTrainer = (id: string) => {
    setTrainers(prev => prev.filter(t => t.id !== id));
  };

  const addBlog = (b: Omit<BlogPost, 'id'>) => {
    const id = "b_" + Date.now();
    setBlogs(prev => [...prev, { ...b, id }]);
  };

  const updateBlog = (id: string, updated: Partial<BlogPost>) => {
    setBlogs(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
  };

  const deleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
  };

  const addGalleryItem = (gi: Omit<GalleryItem, 'id'>) => {
    const id = "g_" + Date.now();
    setGallery(prev => [...prev, { ...gi, id }]);
  };

  const deleteGalleryItem = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  const addLead = (l: Omit<Lead, 'id' | 'date' | 'status'>) => {
    const id = "l_" + Date.now();
    const date = new Date().toISOString().split("T")[0];
    setLeads(prev => [...prev, { ...l, id, date, status: 'new' }]);
  };

  const updateLead = (id: string, updated: Partial<Lead>) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updated } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const logAttendance = (memberId: string) => {
    const today = new Date().toISOString().split("T")[0];
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        if (m.attendanceLogs.includes(today)) return m; // Allow once per day
        return {
          ...m,
          attendanceLogs: [...m.attendanceLogs, today]
        };
      }
      return m;
    }));
  };

  const login = (user: Member) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
  };

  const setAdminMode = (adminMode: boolean) => {
    setIsAdmin(adminMode);
  };

  return (
    <GymContext.Provider value={{
      language, setLanguage,
      activeTab, setActiveTab,
      currentUser, setCurrentUser,
      isAdmin, setIsAdmin,
      members, addMember, updateMember, deleteMember,
      trainers, addTrainer, updateTrainer, deleteTrainer,
      blogs, addBlog, updateBlog, deleteBlog,
      gallery, addGalleryItem, deleteGalleryItem,
      leads, addLead, updateLead, deleteLead,
      logAttendance,
      login, logout, setAdminMode
    }}>
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (!context) throw new Error("useGym must be used inside a GymProvider");
  return context;
};
