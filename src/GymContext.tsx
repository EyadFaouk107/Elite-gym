import React, { createContext, useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Member, Trainer, BlogPost, GalleryItem, Lead } from "./types";
import { useGymStore } from "./store/gymStore";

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
  
  // Database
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

export const GymProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = useGymStore();
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    const raw = location.pathname.split("/")[1] || "home";
    if (raw === "") return "home";
    if (raw === "blog" || raw === "blogs") return "blog"; // unify naming
    return raw;
  };

  const activeTab = getActiveTab();

  // Load backend content on boot
  useEffect(() => {
    store.initializeStore();
  }, []);

  const setActiveTab = (tab: string) => {
    if (tab === "home") {
      navigate("/");
    } else if (tab === "blog") {
      navigate("/blogs");
    } else {
      navigate(`/${tab}`);
    }
  };

  const addMember = async (member: Omit<Member, 'id'>) => {
    await store.registerMember(member);
  };

  const updateMember = async (id: string, updates: Partial<Member>) => {
    await store.updateMemberDetails(id, updates);
  };

  const deleteMember = async (id: string) => {
    await store.deleteMemberFromGym(id);
  };

  const addTrainer = async (trainer: Omit<Trainer, 'id'>) => {
    await store.createNewTrainer(trainer);
  };

  const updateTrainer = async (id: string, updates: Partial<Trainer>) => {
    await store.updateTrainerDetails(id, updates);
  };

  const deleteTrainer = async (id: string) => {
    await store.deleteTrainerFromGym(id);
  };

  const addBlog = async (blog: Omit<BlogPost, 'id'>) => {
    await store.createNewBlog(blog);
  };

  const updateBlog = async (id: string, updates: Partial<BlogPost>) => {
    // Blogs don't have severe editing constraints on backend yet, we mock updating by local filter
    const updatedBlogs = store.blogs.map(b => b.id === id ? { ...b, ...updates } : b);
    useGymStore.setState({ blogs: updatedBlogs });
  };

  const deleteBlog = async (id: string) => {
    await store.deleteBlogFromGym(id);
  };

  const addGalleryItem = async (item: Omit<GalleryItem, 'id'>) => {
    await store.uploadGalleryImage(item);
  };

  const deleteGalleryItem = async (id: string) => {
    await store.deleteGalleryImage(id);
  };

  const addLead = async (lead: Omit<Lead, 'id' | 'date' | 'status'>) => {
    await store.submitNewLead(lead);
  };

  const updateLead = async (id: string, updates: Partial<Lead>) => {
    await store.updateLeadDetails(id, updates);
  };

  const deleteLead = async (id: string) => {
    await store.deleteLeadFromGym(id);
  };

  const logAttendance = async (memberId: string) => {
    await store.recordAttendance(memberId);
  };

  // Legacy login support helper that updates store attributes safely
  const login = (user: Member) => {
    useGymStore.setState({ currentUser: user });
  };

  const logout = () => {
    store.logoutUser();
  };

  const setAdminMode = (adminMode: boolean) => {
    useGymStore.setState({ isAdmin: adminMode });
  };

  return (
    <GymContext.Provider
      value={{
        language: store.language,
        setLanguage: store.setLanguage,
        activeTab,
        setActiveTab,
        currentUser: store.currentUser,
        setCurrentUser: (user) => useGymStore.setState({ currentUser: user }),
        isAdmin: store.isAdmin,
        setIsAdmin: (admin) => useGymStore.setState({ isAdmin: admin }),
        members: store.members,
        addMember,
        updateMember,
        deleteMember,
        trainers: store.trainers,
        addTrainer,
        updateTrainer,
        deleteTrainer,
        blogs: store.blogs,
        addBlog,
        updateBlog,
        deleteBlog,
        gallery: store.gallery,
        addGalleryItem,
        deleteGalleryItem,
        leads: store.leads,
        addLead,
        updateLead,
        deleteLead,
        logAttendance,
        login,
        logout,
        setAdminMode
      }}
    >
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (context === undefined) {
    throw new Error("useGym must be used within a GymProvider");
  }
  return context;
};
