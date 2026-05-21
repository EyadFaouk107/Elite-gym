import React, { useState } from "react";
import { useGym } from "../GymContext";
import { Member, Trainer, BlogPost, GalleryItem, Lead } from "../types";
import { 
  DollarSign, Users, Award, TrendingUp, Edit3, Trash2, 
  Plus, Check, X, ShieldCheck, Mail, Phone, Calendar,
  Activity, BookOpen, Image as ImageIcon, QrCode, MessageSquare
} from "lucide-react";

export const AdminDashboardView: React.FC = () => {
  const { 
    language, members, addMember, updateMember, deleteMember,
    trainers, addTrainer, updateTrainer, deleteTrainer,
    blogs, addBlog, deleteBlog,
    gallery, addGalleryItem, deleteGalleryItem,
    leads, updateLead, deleteLead
  } = useGym();

  const [activeAdminSubTab, setActiveAdminSubTab] = useState<'metrics' | 'members' | 'trainers' | 'blogs' | 'gallery' | 'leads'>('metrics');

  // Input states for Member CRUD
  const [memberForm, setMemberForm] = useState({
    name: "", nameAr: "", email: "", phone: "", planType: "monthly" as any, status: 'active' as any
  });
  const [showMemberForm, setShowMemberForm] = useState(false);

  // Input States for Trainer CRUD
  const [trainerForm, setTrainerForm] = useState({
    name: "", nameAr: "", specialization: "", specializationAr: "", experience: "", experienceAr: "", certifications: "", certificationsAr: "", successRates: "90%", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80"
  });
  const [showTrainerForm, setShowTrainerForm] = useState(false);

  // Input States for Blog Admin
  const [blogForm, setBlogForm] = useState({
    title: "", titleAr: "", summary: "", summaryAr: "", content: "", contentAr: "", category: "training" as any, author: "Admin", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80"
  });
  const [showBlogForm, setShowBlogForm] = useState(false);

  // Input states for Gallery Upload
  const [galleryForm, setGalleryForm] = useState({
    title: "", titleAr: "", url: "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?w=400&auto=format&fit=crop&q=80", category: "gym" as any
  });
  const [showGalleryForm, setShowGalleryForm] = useState(false);

  // QR scanner simulation states
  const [scannedMemberId, setScannedMemberId] = useState("");
  const [scanMessage, setScanMessage] = useState("");

  // Analytical metrics calculations
  const totalSubscribers = members.length;
  const activeCount = members.filter(m => m.status === 'active').length;
  
  const totalLeads = leads.length;
  const totalRevenue = members.reduce((sum, m) => {
    const pmSum = m.paymentHistory.reduce((s, p) => s + p.amount, 0);
    return sum + pmSum;
  }, 0);

  // Handler for Member adding
  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberForm.name || !memberForm.phone) return;

    const today = new Date().toISOString().split("T")[0];
    const expiryDate = new Date();
    if (memberForm.planType === 'monthly') expiryDate.setMonth(expiryDate.getMonth() + 1);
    else if (memberForm.planType === 'quarterly') expiryDate.setMonth(expiryDate.getMonth() + 3);
    else expiryDate.setFullYear(expiryDate.getFullYear() + 1);

    const amountToPay = memberForm.planType === 'monthly' ? 500 : memberForm.planType === 'quarterly' ? 1200 : 3500;

    addMember({
      name: memberForm.name,
      nameAr: memberForm.nameAr || memberForm.name,
      email: memberForm.email || `${memberForm.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      phone: memberForm.phone,
      status: memberForm.status,
      planType: memberForm.planType,
      startDate: today,
      endDate: expiryDate.toISOString().split("T")[0],
      paymentHistory: [
        { id: "p_" + Date.now(), amount: amountToPay, date: today, method: "Cash" }
      ],
      attendanceLogs: [],
      weightHistory: [
        { date: today, weight: 80, bodyFat: 20, muscleMass: 33 }
      ],
      loggedWorkouts: [],
      goals: ["Lose weight", "Maintain routine consistency"]
    });

    setMemberForm({ name: "", nameAr: "", email: "", phone: "", planType: "monthly", status: 'active' });
    setShowMemberForm(false);
  };

  // Handler for Trainer adding
  const handleCreateTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trainerForm.name || !trainerForm.specialization) return;

    addTrainer({
      name: trainerForm.name,
      nameAr: trainerForm.nameAr || trainerForm.name,
      specialization: trainerForm.specialization,
      specializationAr: trainerForm.specializationAr || trainerForm.specialization,
      experience: trainerForm.experience,
      experienceAr: trainerForm.experienceAr || trainerForm.experience,
      certifications: trainerForm.certifications.split(",").map(c => c.trim()),
      certificationsAr: trainerForm.certificationsAr.split(",").map(c => c.trim()),
      image: trainerForm.image,
      whatsapp: "+201006216301",
      successRates: trainerForm.successRates
    });

    setTrainerForm({ name: "", nameAr: "", specialization: "", specializationAr: "", experience: "", experienceAr: "", certifications: "", certificationsAr: "", successRates: "90%", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80" });
    setShowTrainerForm(false);
  };

  // Handler for Blog adding
  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;

    addBlog({
      title: blogForm.title,
      titleAr: blogForm.titleAr || blogForm.title,
      summary: blogForm.summary,
      summaryAr: blogForm.summaryAr || blogForm.summary,
      content: blogForm.content,
      contentAr: blogForm.contentAr || blogForm.content,
      category: blogForm.category,
      categoryAr: blogForm.category === 'nutrition' ? 'تخسيس وتغذية' : 'تمرين وقوة',
      author: blogForm.author,
      date: new Date().toISOString().split("T")[0],
      readTime: "5 mins read",
      image: blogForm.image
    });

    setBlogForm({ title: "", titleAr: "", summary: "", summaryAr: "", content: "", contentAr: "", category: "training", author: "Admin", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80" });
    setShowBlogForm(false);
  };

  // Handler for Gallery Item uploads
  const handleCreateGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.url) return;

    addGalleryItem({
      title: galleryForm.title,
      titleAr: galleryForm.titleAr || galleryForm.title,
      url: galleryForm.url,
      category: galleryForm.category
    });

    setGalleryForm({ title: "", titleAr: "", url: "https://images.unsplash.com/photo-1511067007398-7e4b90cfa4bc?w=400&auto=format&fit=crop&q=80", category: "gym" });
    setShowGalleryForm(false);
  };

  // Active simulated QR Check-In function
  const handleSimulateQRScan = (e: React.FormEvent) => {
    e.preventDefault();
    const found = members.find(m => m.id === scannedMemberId);
    if (!found) {
      setScanMessage(language === 'ar' ? "❌ كود المشترك غير موجود بالسيستم!" : "❌ Member ID not found!");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (found.attendanceLogs.includes(today)) {
      setScanMessage(language === 'ar' ? `⚠️ البطل ${found.nameAr} مسجل حضور بالفعل اليوم!` : `⚠️ ${found.name} is already logged on date!`);
      return;
    }

    // Append attendance date
    const updatedAttendance = [...found.attendanceLogs, today];
    updateMember(found.id, { attendanceLogs: updatedAttendance });
    setScanMessage(language === 'ar' ? `✅ تم تسجيل دخول البطل: ${found.nameAr} بنجاح!` : `✅ Access authorized for: ${found.name}!`);
    setScannedMemberId("");
  };

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header row and state identifiers */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/5 pb-6 gap-6">
          <div className="space-y-1">
            <span className="bg-gym-premium text-gym-dark text-[10px] uppercase tracking-widest px-3 py-1 font-black rounded-xl">
              {language === 'ar' ? 'لوحة تحكم المشرف والمدير مخصصة' : 'SYS-ADMIN COMMAND CENTER'}
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-black text-white uppercase tracking-wider">
              {language === 'ar' ? 'إدارة صالة إيليت جيم ومجتمع الأبطال' : 'ELITE GYM CONTROL PANEL'}
            </h1>
            <p className="text-xs text-gray-400 font-sans">
              {language === 'ar' ? 'إصدار العضويات، تتبع الإيرادات النقدية، صانع المقالات، وإدارة بيانات المدربين.' : 'Review gross receivables, manage subscription statuses, curate health reports, and compile news blocks.'}
            </p>
          </div>

          {/* Quick simulated QR terminal in the header */}
          <div className="bg-gym-card border border-white/5 p-4 rounded-xl max-w-sm shrink-0">
            <h4 className="text-[10px] text-gray-550 font-black uppercase tracking-widest flex items-center mb-2"><QrCode className="w-4 h-4 mr-1 text-gym-accent" /> {language === 'ar' ? 'محاكي بوابات الباركود الذكية NFC' : 'EMULATE GYM DOOR KEYPAD SCAN'}</h4>
            <form onSubmit={handleSimulateQRScan} className="flex gap-2">
              <input 
                type="text" 
                placeholder={language === 'ar' ? 'كود المشترك (مثال: m1)' : 'Subscriber ID (e.g., m1)'}
                value={scannedMemberId}
                onChange={(e) => setScannedMemberId(e.target.value)}
                className="bg-gym-dark border border-white/5 px-3 py-1.5 text-xs text-white rounded-xl focus:outline-none w-36 font-mono"
              />
              <button type="submit" className="bg-gym-accent hover:bg-gym-orange hover:scale-105 text-white font-display text-[9px] font-bold px-3 py-1.5 rounded-xl uppercase transition-all duration-200 cursor-pointer">{language === 'ar' ? 'دخول' : 'Authorize'}</button>
            </form>
            {scanMessage && (
              <p className="text-[9px] font-mono font-bold mt-2 text-gym-premium tracking-wide">{scanMessage}</p>
            )}
          </div>
        </div>

        {/* Categories Pills sub navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4">
          {[
            { id: 'metrics', icon: <TrendingUp className="w-4 h-4" />, en: 'Receivables & Analytics', ar: 'مؤشرات المالية والإيرادات' },
            { id: 'members', icon: <Users className="w-4 h-4" />, en: 'Members Control', ar: 'إدارة شؤون المشتركين' },
            { id: 'trainers', icon: <Award className="w-4 h-4" />, en: 'Coaches Board', ar: 'تعديل بيانات المدربين' },
            { id: 'blogs', icon: <BookOpen className="w-4 h-4" />, en: 'Blog Publisher', ar: 'ناشر المقالات الرياضية' },
            { id: 'gallery', icon: <ImageIcon className="w-4 h-4" />, en: 'Gallery Manager', ar: 'معرض الصور والفيديوهات' },
            { id: 'leads', icon: <MessageSquare className="w-4 h-4" />, en: 'WhatsApp Leads Inbox', ar: 'صندوق رسائل واتساب الواردة' }
          ].map(sb => (
            <button
              key={sb.id}
              onClick={() => {
                setActiveAdminSubTab(sb.id as any);
                setScanMessage("");
              }}
              className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-xl text-xs font-bold font-sans transition-all duration-200 cursor-pointer ${
                activeAdminSubTab === sb.id 
                  ? 'bg-gym-accent text-white shadow-[0_4px_10px_rgba(249,115,22,0.2)]' 
                  : 'text-gray-400 hover:text-white hover:bg-gym-card border border-transparent hover:border-white/5'
              }`}
            >
              {sb.icon}
              <span>{language === 'ar' ? sb.ar : sb.en}</span>
            </button>
          ))}
        </div>

        {/* Sub-tab view contents */}
        {activeAdminSubTab === 'metrics' && (
          <div className="space-y-8 animate-fade-in">
            {/* Standard stat tiles */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-gym-card border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono">{language === 'ar' ? 'إجمالي الاشتراكات المسلوبة' : 'Gross Receivables'}</p>
                    <h3 className="text-3xl font-mono font-bold text-gym-premium mt-1">{totalRevenue} EGP</h3>
                  </div>
                  <div className="p-3 bg-gym-premium/10 border border-gym-premium/30 text-gym-premium rounded-xl"><DollarSign className="w-5 h-5" /></div>
                </div>
              </div>

              <div className="bg-gym-card border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono">{language === 'ar' ? 'إجمالي الوحوش المشتركين بالصالة' : 'Simulated Subscribers'}</p>
                    <h3 className="text-3xl font-display font-extrabold text-white mt-1">{totalSubscribers} {language === 'ar' ? 'بطل' : 'Active'}</h3>
                  </div>
                  <div className="p-3 bg-gym-accent/10 border border-gym-accent/30 text-gym-accent rounded-xl"><Users className="w-5 h-5" /></div>
                </div>
              </div>

              <div className="bg-gym-card border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono">{language === 'ar' ? 'الأبطال ذوي الباقات الفعالة' : 'Active Gate Passes'}</p>
                    <h3 className="text-3xl font-display font-extrabold text-emerald-400 mt-1">{activeCount} {language === 'ar' ? 'بطل' : 'Passes'}</h3>
                  </div>
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl"><Check className="w-5 h-5" /></div>
                </div>
              </div>

              <div className="bg-gym-card border border-white/5 rounded-xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-mono">{language === 'ar' ? 'المستفسرين الجدد بانتظار واتساب' : 'Pending Leads registered'}</p>
                    <h3 className="text-3xl font-display font-extrabold text-gym-orange mt-1">{totalLeads} {language === 'ar' ? 'مستفسر' : 'leads'}</h3>
                  </div>
                  <div className="p-3 bg-gym-orange/10 border border-gym-orange/30 text-gym-orange rounded-xl"><MessageSquare className="w-5 h-5 animate-pulse" /></div>
                </div>
              </div>

            </div>

            {/* Financial charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Gross Income Chart */}
              <div className="bg-gym-card border border-white/5 rounded-xl p-6 space-y-4">
                <h4 className="text-sm font-display uppercase font-bold text-white">{language === 'ar' ? 'رسم بياني للإيرادات الشهرية' : 'MONTHLY REVENUE FLOWS'}</h4>
                <div className="h-[200px] w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Horizontal lines */}
                    <line x1="10" y1="50" x2="490" y2="50" stroke="#1f1f1f" strokeWidth="1" />
                    <line x1="10" y1="100" x2="490" y2="100" stroke="#1f1f1f" strokeWidth="1" />
                    <line x1="10" y1="150" x2="490" y2="150" stroke="#1f1f1f" strokeWidth="1" />

                    {/* Columns representation bars */}
                    <g fill="#F97316">
                      {/* Jan */}
                      <rect x="50" y="110" width="30" height="70" rx="3" opacity="0.8" />
                      {/* Feb */}
                      <rect x="130" y="90" width="30" height="90" rx="3" opacity="0.8" />
                      {/* Mar */}
                      <rect x="210" y="60" width="30" height="120" rx="3" opacity="0.8" />
                      {/* Apr */}
                      <rect x="290" y="40" width="30" height="140" rx="3" opacity="0.8" />
                      {/* May */}
                      <rect x="370" y="30" width="30" height="150" rx="3" fill="#F97316" />
                    </g>
                  </svg>
                </div>
                <div className="flex justify-between font-mono text-[9px] text-gray-500 px-6 font-sans">
                  <span>Jan (12k)</span>
                  <span>Feb (15k)</span>
                  <span>Mar (18k)</span>
                  <span>Apr (24k)</span>
                  <span>May (28k)</span>
                </div>
              </div>

              {/* Popular subscription tiers breakdown */}
              <div className="bg-gym-card border border-white/5 rounded-xl p-6 space-y-4 font-sans">
                <h4 className="text-sm font-display uppercase font-bold text-white tracking-widest">{language === 'ar' ? 'توزيع المشتركين على الباقات' : 'POPULAR MEMBERSHIP TIERS BRAND'}</h4>
                <div className="space-y-3.5 pt-4">
                  {[
                    { label: "Quarterly Pass (3-Months)", labelAr: "اشتراك ٣ شهور (الطلاب)", count: 18, color: "bg-gym-accent", percent: 45 },
                    { label: "Standard Monthly Access", labelAr: "الاشتراك الشهري العادي", count: 12, color: "bg-gym-orange", percent: 30 },
                    { label: "Annual Gold Membership", labelAr: "الاشتراك السنوي الذهبي", count: 6, color: "bg-gym-premium", percent: 15 },
                    { label: "VIP Royal Treatment", labelAr: "الباقة الملكية VIP", count: 4, color: "bg-white", percent: 10 }
                  ].map((tier, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-xs text-gray-300">
                        <span>{language === 'ar' ? tier.labelAr : tier.label}</span>
                        <span className="font-mono text-gray-500">({tier.count} members) — {tier.percent}%</span>
                      </div>
                      <div className="w-full bg-gym-dark h-2 rounded-xl overflow-hidden border border-white/5">
                        <div className={`h-full ${tier.color}`} style={{ width: `${tier.percent}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Members CRUD manager view */}
        {activeAdminSubTab === 'members' && (
          <div className="space-y-6 animate-fade-in font-sans">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display uppercase font-bold text-white">{language === 'ar' ? 'قائمة المشتركين الحاليين بالصالة' : 'ACTIVE GYM SUBSCRIBERS'}</h3>
              <button 
                onClick={() => setShowMemberForm(!showMemberForm)}
                className="bg-gym-accent hover:bg-gym-orange hover:scale-102 text-white font-display text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all duration-250 cursor-pointer"
              >
                {showMemberForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{language === 'ar' ? 'إصدار عضوية جديدة بطل' : 'ISSUE NEW PORTAL PASS'}</span>
              </button>
            </div>

            {/* Addition form */}
            {showMemberForm && (
              <form onSubmit={handleCreateMember} className="bg-gym-card border border-white/5 p-6 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'اسم العميل بالإنجليزية' : 'Name (english)'}</label>
                  <input 
                    type="text" required
                    placeholder="e.g., Captain Sayed"
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'اسم العميل بالعربية' : 'Name (arabic)'}</label>
                  <input 
                    type="text"
                    placeholder="مثال: كابتن سيد"
                    value={memberForm.nameAr}
                    onChange={(e) => setMemberForm({ ...memberForm, nameAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'رقم موبايل المشترك' : 'Mobile / WhatsApp phone'}</label>
                  <input 
                    type="tel" required
                    placeholder="e.g., 01006216301"
                    value={memberForm.phone}
                    onChange={(e) => setMemberForm({ ...memberForm, phone: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'نوع باقة الاشتراك' : 'Subscription Tier'}</label>
                  <select 
                    value={memberForm.planType}
                    onChange={(e) => setMemberForm({ ...memberForm, planType: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none cursor-pointer"
                  >
                    <option value="monthly">{language === 'ar' ? 'اشتراك شهري عادي' : 'Monthly Access'}</option>
                    <option value="quarterly">{language === 'ar' ? 'اشتراك ٣ شهور (الطلاب)' : 'Quarterly Student Pass'}</option>
                    <option value="annual">{language === 'ar' ? 'الاشتراك السنوي الذهبي' : 'Annual Gold'}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'حالة الباقة الحالية' : 'Gate Pass Validity'}</label>
                  <select 
                    value={memberForm.status}
                    onChange={(e) => setMemberForm({ ...memberForm, status: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none cursor-pointer"
                  >
                    <option value="active">{language === 'ar' ? 'فعال ومفعل البوابة' : 'Active (Pass on)'}</option>
                    <option value="expired">{language === 'ar' ? 'منتهي ومغلق البوابة' : 'Expired (Blocked)'}</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.01] text-white font-display text-xs font-bold uppercase tracking-wider h-10 rounded-xl self-end w-full transition-all cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.15)]"
                >
                  {language === 'ar' ? 'تأكيد وإصدار الكارنيه' : 'CONFIRM & ISSUE'}
                </button>
              </form>
            )}

            {/* Members table */}
            <div className="bg-gym-card border border-white/5 rounded-xl overflow-x-auto">
              <table className="w-full text-left rtl:text-right border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/5 bg-gym-dark text-gray-400 uppercase font-mono font-bold tracking-widest">
                    <th className="p-4">{language === 'ar' ? 'كود بطل' : 'ID'}</th>
                    <th className="p-4">{language === 'ar' ? 'الاسم' : 'Subscriber Info'}</th>
                    <th className="p-4">{language === 'ar' ? 'رقم التليفون' : 'Contact Phone'}</th>
                    <th className="p-4">{language === 'ar' ? 'نوع الباقة' : 'Subscription Tier'}</th>
                    <th className="p-4">{language === 'ar' ? 'صلاحية الدخول' : 'Gate Status'}</th>
                    <th className="p-4">{language === 'ar' ? 'تاريخ الانتهاء' : 'Valid until'}</th>
                    <th className="p-4 text-center">{language === 'ar' ? 'إجراءات المدير' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono font-bold text-gym-premium">{m.id}</td>
                      <td className="p-4">
                        <div className="font-semibold text-white">{language === 'ar' ? m.nameAr : m.name}</div>
                        <div className="text-[10px] text-gray-500 font-mono">{m.email}</div>
                      </td>
                      <td className="p-4 font-mono">{m.phone}</td>
                      <td className="p-4 capitalize">{m.planType}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-0.5 rounded-xl text-[10px] uppercase font-bold ${
                          m.status === 'active' ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-600/10 text-red-500 border border-red-500/20'
                        }`}>
                          {m.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4 font-mono">{m.endDate}</td>
                      <td className="p-4 text-center space-x-2 rtl:space-x-reverse">
                        {/* Toggle active status */}
                        <button 
                          onClick={() => updateMember(m.id, { status: m.status === 'active' ? 'expired' : 'active' })}
                          className="px-2.5 py-1 bg-gym-dark hover:bg-gym-accent hover:text-white border border-white/5 rounded-xl text-[10px] font-sans transition-all cursor-pointer"
                        >
                          {language === 'ar' ? 'تغيير الحالة' : 'Validity'}
                        </button>
                        <button 
                          onClick={() => deleteMember(m.id)}
                          className="p-1 px-1.5 bg-gym-dark/50 hover:bg-gym-accent border border-white/5 rounded-xl text-red-550 hover:text-white transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Trainers CRM list admin sub tab */}
        {activeAdminSubTab === 'trainers' && (
          <div className="space-y-6 animate-fade-in font-sans">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display uppercase font-bold text-white">{language === 'ar' ? 'إدارة الكباتن والمدربين المعتمدين' : 'ELITE GYM COACHES CRM'}</h3>
              <button 
                onClick={() => setShowTrainerForm(!showTrainerForm)}
                className="bg-gym-accent hover:bg-gym-orange hover:scale-102 text-white font-display text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {showTrainerForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{language === 'ar' ? 'إضافة مدرب جديد' : 'ADD NEW COACH'}</span>
              </button>
            </div>

            {/* Addition form */}
            {showTrainerForm && (
              <form onSubmit={handleCreateTrainer} className="bg-gym-card border border-white/5 p-6 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'الاسم بالإنكليزية' : 'Coach English Name'}</label>
                  <input 
                    type="text" required
                    value={trainerForm.name}
                    onChange={(e) => setTrainerForm({ ...trainerForm, name: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'الاسم بالعربية' : 'Coach Arabic Name'}</label>
                  <input 
                    type="text" required
                    value={trainerForm.nameAr}
                    onChange={(e) => setTrainerForm({ ...trainerForm, nameAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'التخصص الطبي الرياضي' : 'Specialization (eng)'}</label>
                  <input 
                    type="text" required
                    value={trainerForm.specialization}
                    onChange={(e) => setTrainerForm({ ...trainerForm, specialization: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'التخصص بالعربية' : 'Specialization (Ar)'}</label>
                  <input 
                    type="text" required
                    value={trainerForm.specializationAr}
                    onChange={(e) => setTrainerForm({ ...trainerForm, specializationAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'الشهادات (افصل بفواصل)' : 'Certifications (comma separated)'}</label>
                  <input 
                    type="text" required
                    placeholder="IFBB Pro Card, ISSA Diet Master"
                    value={trainerForm.certifications}
                    onChange={(e) => setTrainerForm({ ...trainerForm, certifications: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'الشهادات بالعربية (افصل بفواصل)' : 'Certs Arabic (comma separated)'}</label>
                  <input 
                    type="text" required
                    placeholder="كارت احتراف IFBB, دبلومة تغذية ISSA"
                    value={trainerForm.certificationsAr}
                    onChange={(e) => setTrainerForm({ ...trainerForm, certificationsAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.01] text-white font-display text-xs font-bold uppercase tracking-wider h-10 rounded-xl self-end w-full transition-all cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.15)]"
                >
                  {language === 'ar' ? 'تأكيد وإضافة المدرب' : 'SAVE COACH DETAILS'}
                </button>
              </form>
            )}

            {/* List trainers inside card grid with delete capability */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trainers.map((tr) => (
                <div key={tr.id} className="bg-gym-card border border-white/5 rounded-xl p-5 flex items-center justify-between">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={tr.image} alt={tr.name} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-sm font-bold font-display text-white uppercase">{language === 'ar' ? tr.nameAr : tr.name}</h4>
                      <p className="text-[10px] text-gray-500">{language === 'ar' ? tr.specializationAr : tr.specialization}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTrainer(tr.id)}
                    className="text-gray-650 hover:text-gym-accent p-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Blog Publisher cms admin sub tab */}
        {activeAdminSubTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in font-sans">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display uppercase font-bold text-white">{language === 'ar' ? 'إصدار ونشر مقالات الصحة والحديد' : 'ELITE GYM PRESS CMS'}</h3>
              <button 
                onClick={() => setShowBlogForm(!showBlogForm)}
                className="bg-gym-accent hover:bg-gym-orange hover:scale-102 text-white font-display text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              >
                {showBlogForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{language === 'ar' ? 'كتابة ونشر مقال جديد' : 'PUBLISH NEW ARTICLE'}</span>
              </button>
            </div>

            {/* Addition form */}
            {showBlogForm && (
              <form onSubmit={handleCreateBlog} className="bg-gym-card border border-white/5 p-6 rounded-xl space-y-4 animate-fade-in max-w-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">English Title</label>
                    <input 
                      type="text" required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">العنوان بالعربية</label>
                    <input 
                      type="text" required
                      value={blogForm.titleAr}
                      onChange={(e) => setBlogForm({ ...blogForm, titleAr: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Summary description (eng)</label>
                    <input 
                      type="text" required
                      value={blogForm.summary}
                      onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">ملخص المقال بالعربية</label>
                    <input 
                      type="text" required
                      value={blogForm.summaryAr}
                      onChange={(e) => setBlogForm({ ...blogForm, summaryAr: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">Full english text content</label>
                  <textarea 
                    rows={4} required
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">النص الكامل للموضوع بالعربية</label>
                  <textarea 
                    rows={4} required
                    value={blogForm.contentAr}
                    onChange={(e) => setBlogForm({ ...blogForm, contentAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pb-2">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Category</label>
                    <select 
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent cursor-pointer"
                    >
                      <option value="training">Training</option>
                      <option value="nutrition">Nutrition</option>
                      <option value="lifestyle">Lifestyle</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Author signature</label>
                    <input 
                      type="text" required
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.01] text-white font-display text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-xl transition-all cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.15)]"
                >
                  {language === 'ar' ? 'تأكيد ونشر المقال فوراً' : 'CONFIRM & POST BROADCAST'}
                </button>
              </form>
            )}

            {/* List articles available with quick removes */}
            <div className="bg-gym-card border border-white/5 rounded-xl divide-y divide-white/5 leading-none">
              {blogs.map((b) => (
                <div key={b.id} className="p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={b.image} alt={b.title} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase shrink-0">{language === 'ar' ? b.titleAr : b.title}</h4>
                      <div className="text-[10px] text-gray-500 font-mono mt-1">{b.date} — {b.author}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteBlog(b.id)}
                    className="text-gray-650 hover:text-gym-accent p-2 rounded-xl transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Gallery upload system sub tab */}
        {activeAdminSubTab === 'gallery' && (
          <div className="space-y-6 animate-fade-in font-sans">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display uppercase font-bold text-white">{language === 'ar' ? 'تنظيم معرض صور وفيديوهات الجيم' : 'GYM FLOOR VISUAL MEDIA FILES CMS'}</h3>
              <button 
                onClick={() => setShowGalleryForm(!showGalleryForm)}
                className="bg-gym-accent hover:bg-gym-orange hover:scale-102 text-white font-display text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              >
                {showGalleryForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{language === 'ar' ? 'رفع صورة جديدة للمعرض' : 'UPLOAD NEW JPEG'}</span>
              </button>
            </div>

            {/* Addition form */}
            {showGalleryForm && (
              <form onSubmit={handleCreateGalleryItem} className="bg-gym-card border border-white/5 p-6 rounded-xl space-y-4 animate-fade-in max-w-md">
                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'اسم الصورة بالإنجليزية' : 'Media Title'}</label>
                  <input 
                    type="text" required
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'اسم الصورة بالعربية' : 'Arabic Media Title'}</label>
                  <input 
                    type="text" required
                    value={galleryForm.titleAr}
                    onChange={(e) => setGalleryForm({ ...galleryForm, titleAr: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'رابط ملف الصورة (URL)' : 'Raw image address (URL)'}</label>
                  <input 
                    type="text" required
                    placeholder="https://images.unsplash.com/photo-..."
                    value={galleryForm.url}
                    onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'تصنيف الصورة الرياضي' : 'Category'}</label>
                  <select 
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent cursor-pointer"
                  >
                    <option value="gym">Gym Floor / الصالة</option>
                    <option value="equipment">Equipments / أجهزة رياضية</option>
                    <option value="transformations">Transformations / تحرل الأبطال</option>
                    <option value="table-tennis">Table Tennis / تنس كورة طوفان</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 hover:scale-[1.01] text-white font-display text-xs font-bold uppercase tracking-wider py-3 w-full rounded-xl transition-all cursor-pointer shadow-[0_4px_10px_rgba(16,185,129,0.15)]"
                >
                  {language === 'ar' ? 'حفظ الصورة ونشرها في المعرض' : 'PUBLISH TO GALLERY'}
                </button>
              </form>
            )}

            {/* Existing pictures previews with quick deletes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 font-sans">
              {gallery.map(g => (
                <div key={g.id} className="relative h-[120px] rounded-xl overflow-hidden border border-white/5 bg-gym-card group text-glow">
                  <img src={g.url} alt={g.title} className="w-full h-full object-cover filter brightness-75 group-hover:brightness-90 transition-all pointer-events-none" referrerPolicy="no-referrer" />
                  <div className="absolute top-2 right-2 flex space-x-1">
                    <button 
                      onClick={() => deleteGalleryItem(g.id)}
                      className="p-1.5 bg-gym-dark/90 border border-white/5 text-red-500 hover:bg-gym-accent hover:text-white rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="absolute bottom-1.5 left-2 right-2 text-[9px] font-bold text-white max-w-full truncate rounded-xl">
                    {language === 'ar' ? g.titleAr : g.title}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* WhatsApp landing leads management */}
        {activeAdminSubTab === 'leads' && (
          <div className="space-y-6 animate-fade-in font-sans">
            <h3 className="text-xl font-display uppercase font-bold text-white tracking-wider">{language === 'ar' ? 'صندوق رسائل واتساب والمستفسرين الجدد' : 'WHATSAPP ONBOARDING INBOX'}</h3>
            
            <div className="bg-gym-card border border-white/5 rounded-xl overflow-x-auto">
              <table className="w-full text-left rtl:text-right border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/5 bg-gym-dark text-gray-400 uppercase font-mono font-bold tracking-widest text-[9px]">
                    <th className="p-4">{language === 'ar' ? 'التوقيت اليومي' : 'Date'}</th>
                    <th className="p-4">{language === 'ar' ? 'الاسم' : 'Lead Customer'}</th>
                    <th className="p-4">{language === 'ar' ? 'تليفون واتساب' : 'WhatsApp direct Phone'}</th>
                    <th className="p-4">{language === 'ar' ? 'باقة الاهتمام بـ' : 'Desired plan'}</th>
                    <th className="p-4">{language === 'ar' ? 'حالة المتابعة' : 'Followup Status'}</th>
                    <th className="p-4 text-center">{language === 'ar' ? 'خيارات وسر تواصل' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leads.map((l) => (
                    <tr key={l.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono">{l.date}</td>
                      <td className="p-4 font-bold text-white">{l.name}</td>
                      <td className="p-4 font-mono text-gym-premium">+{l.phone}</td>
                      <td className="p-4 capitalize">{l.planInterest}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-0.5 rounded-xl text-[10px] uppercase font-semibold ${
                          l.status === 'new' ? 'bg-gym-accent/10 text-gym-accent border border-gym-accent/20 animate-pulse' : l.status === 'contacted' ? 'bg-gym-orange/10 text-gym-orange' : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {l.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4 text-center space-x-2 rtl:space-x-reverse">
                        {/* Text customer via whatsapp directly */}
                        <a 
                          href={`https://wa.me/${l.phone}?text=${encodeURIComponent(language === 'ar' ? `يا أهلاً يا بطل ${l.name}! بوابة إيليت جيم سجل مستفسراتك لباقة ${l.planInterest}. باب التمرين الـ ٢٤ ساعة مفتوح ليك وتحت أمرك يا بطل!` : `Ahlan Ya Batal ${l.name}! General command desk at Elite Gym recorded your interest for ${l.planInterest}. Let's execute some raw lifting!`)}`}
                          target="_blank" rel="noopener noreferrer"
                          onClick={() => updateLead(l.id, { status: "contacted" })}
                          className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-600 font-display text-[9px] font-bold text-white rounded-xl transition-colors uppercase inline-block cursor-pointer"
                        >
                          {language === 'ar' ? 'دردش واتساب وتواصل للخصم' : 'Ping client'}
                        </a>
                        <button 
                          onClick={() => updateLead(l.id, { status: "converted" })}
                          className="px-2 py-1 bg-gym-dark hover:bg-white hover:text-gym-dark border border-white/5 text-[10px] rounded-xl transition-all cursor-pointer uppercase"
                        >
                          {language === 'ar' ? 'تم شراؤه واشترك بالصالة' : 'Convert'}
                        </button>
                        <button 
                          onClick={() => deleteLead(l.id)}
                          className="p-1 px-1.5 bg-gym-dark hover:bg-gym-accent border border-white/5 rounded-xl text-red-550 hover:text-white transition-all cursor-pointer/35 cursor-pointer"
                        >
                          <Trash2 className="w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
          </div>
        )}

      </div>
    </div>
  );
};
