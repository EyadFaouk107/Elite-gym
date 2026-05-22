import { create } from "zustand";
import { Member, Trainer, BlogPost, GalleryItem, Lead, ChatMessage } from "../types";
import i18n from "../i18n";

interface GymState {
  language: "en" | "ar";
  setLanguage: (lang: "en" | "ar") => void;
  isLoading: boolean;
  
  // Auth state
  currentUser: Member | null;
  isAdmin: boolean;
  token: string | null;
  
  // Database datasets
  members: Member[];
  trainers: Trainer[];
  blogs: BlogPost[];
  gallery: GalleryItem[];
  leads: Lead[];
  
  // Notifications
  toasts: { id: string; message: string; type: "success" | "error" | "info" }[];
  addToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;

  // Sync methods
  initializeStore: () => Promise<void>;
  
  // Auth actions
  loginUser: (username: string, password: string) => Promise<boolean>;
  logoutUser: () => Promise<void>;
  checkSession: () => Promise<void>;
  
  // Member actions
  registerMember: (member: Omit<Member, "id">) => Promise<void>;
  updateMemberDetails: (id: string, updates: Partial<Member>) => Promise<void>;
  deleteMemberFromGym: (id: string) => Promise<void>;
  recordAttendance: (memberId: string) => Promise<boolean>;
  
  // Trainer actions
  createNewTrainer: (trainer: Omit<Trainer, "id">) => Promise<void>;
  updateTrainerDetails: (id: string, updates: Partial<Trainer>) => Promise<void>;
  deleteTrainerFromGym: (id: string) => Promise<void>;
  
  // Blog actions
  createNewBlog: (blog: Omit<BlogPost, "id">) => Promise<void>;
  deleteBlogFromGym: (id: string) => Promise<void>;
  
  // Gallery actions
  uploadGalleryImage: (item: Omit<GalleryItem, "id">) => Promise<void>;
  deleteGalleryImage: (id: string) => Promise<void>;
  
  // Lead actions
  submitNewLead: (lead: Omit<Lead, "id" | "date" | "status">) => Promise<void>;
  updateLeadDetails: (id: string, updates: Partial<Lead>) => Promise<void>;
  deleteLeadFromGym: (id: string) => Promise<void>;
}

export const useGymStore = create<GymState>((set, get) => ({
  language: (localStorage.getItem("el_language") as "en" | "ar") || "ar",
  setLanguage: (lang) => {
    localStorage.setItem("el_language", lang);
    i18n.changeLanguage(lang);
    set({ language: lang });
  },
  isLoading: false,
  currentUser: null,
  isAdmin: false,
  token: localStorage.getItem("el_token") || null,
  
  members: [],
  trainers: [],
  blogs: [],
  gallery: [],
  leads: [],
  
  toasts: [],
  addToast: (message, type = "info") => {
    const id = "toast_" + Date.now() + "_" + Math.random();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => get().removeToast(id), 4000);
  },
  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  initializeStore: async () => {
    set({ isLoading: true });
    try {
      get().setLanguage(get().language); // sync i18n
      
      // Attempt verification checks first
      await get().checkSession();

      // Fetch dynamic datasets
      const [mRes, tRes, bRes, gRes, lRes] = await Promise.all([
        fetch("/api/members"),
        fetch("/api/trainers"),
        fetch("/api/blogs"),
        fetch("/api/gallery"),
        fetch("/api/leads")
      ]);

      const members = mRes.ok ? await mRes.json() : [];
      const trainers = tRes.ok ? await tRes.json() : [];
      const blogs = bRes.ok ? await bRes.json() : [];
      const gallery = gRes.ok ? await gRes.json() : [];
      const leads = lRes.ok ? await lRes.json() : [];

      set({ members, trainers, blogs, gallery, leads });
    } catch (error) {
      console.warn("Could not sync store from REST API. Running local cache mode.");
      // Read backups from localStorage
      const cachedMembers = localStorage.getItem("gt_members");
      const cachedTrainers = localStorage.getItem("gt_trainers");
      const cachedBlogs = localStorage.getItem("gt_blogs");
      const cachedGallery = localStorage.getItem("gt_gallery");
      const cachedLeads = localStorage.getItem("gt_leads");

      set({
        members: cachedMembers ? JSON.parse(cachedMembers) : [],
        trainers: cachedTrainers ? JSON.parse(cachedTrainers) : [],
        blogs: cachedBlogs ? JSON.parse(cachedBlogs) : [],
        gallery: cachedGallery ? JSON.parse(cachedGallery) : [],
        leads: cachedLeads ? JSON.parse(cachedLeads) : []
      });
    } finally {
      set({ isLoading: false });
    }
  },

  loginUser: async (username, password) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed authentication checks");
      }
      const data = await res.json();
      localStorage.setItem("el_token", data.token);
      set({ 
        token: data.token, 
        currentUser: data.user, 
        isAdmin: data.role === "admin" 
      });
      get().addToast(
        get().language === "ar" 
          ? "✅ أهلاً بيك يا بطل! تم تسجيل دخولك بنجاح." 
          : "✅ Welcome back, champion! Authenticated successfully.",
        "success"
      );
      return true;
    } catch (err: any) {
      get().addToast(err.message || "Authentication error", "error");
      return false;
    }
  },

  logoutUser: async () => {
    const token = get().token;
    if (token) {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          headers: { "Authorization": `Bearer ${token}` }
        });
      } catch (e) {
        console.warn("Failed signaling server log out.", e);
      }
    }
    localStorage.removeItem("el_token");
    set({ token: null, currentUser: null, isAdmin: false });
    get().addToast(
      get().language === "ar" 
        ? "🔒 تم تسجيل الخروج بأمان. تمرين سعيد!" 
        : "🔒 Securely logged out. Hope to lift soon!",
      "info"
    );
  },

  checkSession: async () => {
    const token = get().token;
    if (!token) return;
    try {
      const res = await fetch("/api/auth/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        set({ currentUser: data.user, isAdmin: data.role === "admin" });
      } else {
        localStorage.removeItem("el_token");
        set({ token: null, currentUser: null, isAdmin: false });
      }
    } catch (e) {
      console.warn("Session check failed, running local token state checks.");
    }
  },

  registerMember: async (member) => {
    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(member)
      });
      if (!res.ok) throw new Error("Could not add member");
      const savedMember = await res.json();
      set((state) => ({ members: [savedMember, ...state.members] }));
      get().addToast(
        get().language === "ar" 
          ? "🎟️ صانع البوابات سجل كود اشتراك العضو الجديد!" 
          : "🎟️ Gate manager successfully registered the new membership card!",
        "success"
      );
    } catch (error) {
      console.warn("Mocking locally.");
      const mockMember: Member = {
        ...member,
        id: "mem_" + Date.now(),
        paymentHistory: [{ id: "p_" + Date.now(), amount: 500, date: new Date().toISOString().split("T")[0], method: "Cash" }]
      };
      set((state) => ({ members: [mockMember, ...state.members] }));
      localStorage.setItem("gt_members", JSON.stringify(get().members));
    }
  },

  updateMemberDetails: async (id, updates) => {
    try {
      const res = await fetch(`/api/members/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(updates)
      });
      if (!res.ok) throw new Error("Could not update member");
      const updatedMember = await res.json();
      set((state) => ({
        members: state.members.map((m) => (m.id === id ? updatedMember : m)),
        currentUser: state.currentUser?.id === id ? updatedMember : state.currentUser
      }));
    } catch (error) {
      set((state) => ({
        members: state.members.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        currentUser: state.currentUser?.id === id ? { ...state.currentUser, ...updates } as Member : state.currentUser
      }));
      localStorage.setItem("gt_members", JSON.stringify(get().members));
    }
  },

  deleteMemberFromGym: async (id) => {
    try {
      const res = await fetch(`/api/members/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Could not delete member");
      set((state) => ({ members: state.members.filter((m) => m.id !== id) }));
    } catch (error) {
      set((state) => ({ members: state.members.filter((m) => m.id !== id) }));
      localStorage.setItem("gt_members", JSON.stringify(get().members));
    }
  },

  recordAttendance: async (memberId) => {
    try {
      const res = await fetch(`/api/members/${memberId}/attendance`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Failed QR logs");
      const updatedMember = await res.json();
      set((state) => ({
        members: state.members.map((m) => (m.id === memberId ? updatedMember : m)),
        currentUser: state.currentUser?.id === memberId ? updatedMember : state.currentUser
      }));
      return true;
    } catch (e) {
      const member = get().members.find((m) => m.id === memberId);
      if (member) {
        const today = new Date().toISOString().split("T")[0];
        const updatedLogs = Array.from(new Set([...member.attendanceLogs, today]));
        const updated = { ...member, attendanceLogs: updatedLogs };
        set((state) => ({
          members: state.members.map((m) => (m.id === memberId ? updated : m)),
          currentUser: state.currentUser?.id === memberId ? updated : state.currentUser
        }));
        localStorage.setItem("gt_members", JSON.stringify(get().members));
        return true;
      }
      return false;
    }
  },

  createNewTrainer: async (trainer) => {
    try {
      const res = await fetch("/api/trainers", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(trainer)
      });
      if (!res.ok) throw new Error("Failed coach details saving");
      const savedTrainer = await res.json();
      set((state) => ({ trainers: [savedTrainer, ...state.trainers] }));
    } catch (e) {
      const mockTrainer: Trainer = {
        ...trainer,
        id: "tr_" + Date.now()
      };
      set((state) => ({ trainers: [mockTrainer, ...state.trainers] }));
      localStorage.setItem("gt_trainers", JSON.stringify(get().trainers));
    }
  },

  updateTrainerDetails: async (id, updates) => {
    try {
      const res = await fetch(`/api/trainers/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(updates)
      });
      if (!res.ok) throw new Error("Failed updating coach");
      const updatedTrainer = await res.json();
      set((state) => ({
        trainers: state.trainers.map((t) => (t.id === id ? updatedTrainer : t))
      }));
    } catch (e) {
      set((state) => ({
        trainers: state.trainers.map((t) => (t.id === id ? { ...t, ...updates } : t))
      }));
      localStorage.setItem("gt_trainers", JSON.stringify(get().trainers));
    }
  },

  deleteTrainerFromGym: async (id) => {
    try {
      const res = await fetch(`/api/trainers/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Failed deleting trainer");
      set((state) => ({ trainers: state.trainers.filter((t) => t.id !== id) }));
    } catch (e) {
      set((state) => ({ trainers: state.trainers.filter((t) => t.id !== id) }));
      localStorage.setItem("gt_trainers", JSON.stringify(get().trainers));
    }
  },

  createNewBlog: async (blog) => {
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(blog)
      });
      if (!res.ok) throw new Error("Failed posting article");
      const savedBlog = await res.json();
      set((state) => ({ blogs: [savedBlog, ...state.blogs] }));
    } catch (e) {
      const mockBlog: BlogPost = {
        ...blog,
        id: "bl_" + Date.now(),
        readTime: "5 mins read"
      };
      set((state) => ({ blogs: [mockBlog, ...state.blogs] }));
      localStorage.setItem("gt_blogs", JSON.stringify(get().blogs));
    }
  },

  deleteBlogFromGym: async (id) => {
    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Failed removing blog");
      set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }));
    } catch (e) {
      set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }));
      localStorage.setItem("gt_blogs", JSON.stringify(get().blogs));
    }
  },

  uploadGalleryImage: async (item) => {
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(item)
      });
      if (!res.ok) throw new Error("Failed post gallery");
      const savedItem = await res.json();
      set((state) => ({ gallery: [savedItem, ...state.gallery] }));
    } catch (e) {
      const mockItem: GalleryItem = {
        ...item,
        id: "gl_" + Date.now()
      };
      set((state) => ({ gallery: [mockItem, ...state.gallery] }));
      localStorage.setItem("gt_gallery", JSON.stringify(get().gallery));
    }
  },

  deleteGalleryImage: async (id) => {
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Failed delete gallery");
      set((state) => ({ gallery: state.gallery.filter((g) => g.id !== id) }));
    } catch (e) {
      set((state) => ({ gallery: state.gallery.filter((g) => g.id !== id) }));
      localStorage.setItem("gt_gallery", JSON.stringify(get().gallery));
    }
  },

  submitNewLead: async (lead) => {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
      });
      if (!res.ok) throw new Error("Failed onboarding registration");
      const savedLead = await res.json();
      set((state) => ({ leads: [savedLead, ...state.leads] }));
      get().addToast(
        get().language === "ar" 
          ? "🎉 تم تسجيل بياناتك بنجاح! كابتن شريف عثمان هيتواصل معاك واتساب حالاً." 
          : "🎉 Lead submitted! Lead manager will message you on WhatsApp shortly.",
        "success"
      );
    } catch (e) {
      const mockLead: Lead = {
        ...lead,
        id: "ld_" + Date.now(),
        date: new Date().toISOString().split("T")[0],
        status: "new"
      };
      set((state) => ({ leads: [mockLead, ...state.leads] }));
      localStorage.setItem("gt_leads", JSON.stringify(get().leads));
      get().addToast(
        get().language === "ar" 
          ? "🎉 تم حفظ بياناتك محلياً! تواصل معنا عبر الواتساب للحصول على العرض." 
          : "🎉 Saved registration locally! Match on WhatsApp for promotion benefits.",
        "success"
      );
    }
  },

  updateLeadDetails: async (id, updates) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${get().token}` 
        },
        body: JSON.stringify(updates)
      });
      if (!res.ok) throw new Error("Failed update lead");
      const updatedLead = await res.json();
      set((state) => ({
        leads: state.leads.map((l) => (l.id === id ? updatedLead : l))
      }));
    } catch (e) {
      set((state) => ({
        leads: state.leads.map((l) => (l.id === id ? { ...l, ...updates } : l))
      }));
      localStorage.setItem("gt_leads", JSON.stringify(get().leads));
    }
  },

  deleteLeadFromGym: async (id) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${get().token}` }
      });
      if (!res.ok) throw new Error("Failed delete lead");
      set((state) => ({ leads: state.leads.filter((l) => l.id !== id) }));
    } catch (e) {
      set((state) => ({ leads: state.leads.filter((l) => l.id !== id) }));
      localStorage.setItem("gt_leads", JSON.stringify(get().leads));
    }
  }
}));
