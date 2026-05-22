import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useGym } from "./GymContext";
import { useGymStore } from "./store/gymStore";
import { copy } from "./copy";
import { HeroSection } from "./components/HeroSection";
import { AboutView } from "./components/AboutView";
import { ProgramsView } from "./components/ProgramsView";
import { TrainersView } from "./components/TrainersView";
import { GalleryView } from "./components/GalleryView";
import { BlogsView } from "./components/BlogsView";
import { ContactView } from "./components/ContactView";
import { DashboardView } from "./components/DashboardView";
import { AdminDashboardView } from "./components/AdminDashboardView";
import { BMICalculator } from "./components/BMICalculator";
import { AICoachChat } from "./components/AICoachChat";

import { 
  Menu, X, Globe, LogIn, LogOut, Phone, ShieldCheck, 
  Dumbbell, MessageCircle, Mail, MapPin, Compass, HelpCircle, 
  Award, Heart, Sparkles, Star, AlertTriangle, CheckCircle, Info
} from "lucide-react";

export default function App() {
  const { 
    language, setLanguage, activeTab, setActiveTab,
    currentUser, login, logout, isAdmin, setAdminMode
  } = useGym();

  const store = useGymStore();
  const navigate = useNavigate();
  const location = useLocation();

  const t = copy[language];

  // Mobile drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Login Popup Modal
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "m1", password: "b1" });
  const [loginError, setLoginError] = useState("");

  const handleToggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const success = await store.loginUser(loginForm.username, loginForm.password);
    if (success) {
      setLoginModalOpen(false);
      const isUserAdmin = useGymStore.getState().isAdmin;
      if (isUserAdmin) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      setLoginError(
        language === "ar"
          ? "❌ بيانات مرور أو كود غير معترف به! يرجى الاستعانة بالحسابات التجريبية."
          : "❌ Credentials failed. Match the available demo shortcuts."
      );
    }
  };

  // Nav item links list
  const navItems = [
    { id: "home", path: "/", en: "Home", ar: "الرئيسية" },
    { id: "about", path: "/about", en: "About", ar: "عن جيم تك" },
    { id: "programs", path: "/programs", en: "Programs", ar: "البرامج والأسعار" },
    { id: "trainers", path: "/trainers", en: "Trainers", ar: "المدربين" },
    { id: "gallery", path: "/gallery", en: "Gallery", ar: "الصور والفرع" },
    { id: "blog", path: "/blogs", en: "Blogs", ar: "المدونة الصحية" },
    { id: "contact", path: "/contact", en: "Contact", ar: "التواصل والموقع" }
  ];

  // Check language configuration
  useEffect(() => {
    const isAr = language === "ar";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className={`min-h-screen bg-gym-dark text-gray-100 flex flex-col font-sans ${language === 'ar' ? 'font-cairo' : ''}`} id="app_root">
      
      {/* Toast notifications portal */}
      <div className="fixed top-24 right-4 left-4 md:left-auto md:right-6 z-60 space-y-3 pointer-events-none max-w-sm w-full">
        {store.toasts.map((toast) => (
          <div 
            key={toast.id}
            className="pointer-events-auto flex items-center gap-3 bg-gym-card/95 border border-white/10 px-4 py-3.5 rounded-xl shadow-2xl animate-fade-in text-xs text-white uppercase tracking-wider"
          >
            {toast.type === "success" && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />}
            {toast.type === "error" && <AlertTriangle className="w-4 h-4 text-gym-accent shrink-0" />}
            {toast.type === "info" && <Info className="w-4 h-4 text-gym-premium shrink-0" />}
            
            <p className="flex-1 font-semibold">{toast.message}</p>
            
            <button 
              onClick={() => store.removeToast(toast.id)} 
              className="text-white/40 hover:text-white font-bold"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Premium Dark Navigation Bar */}
      <nav className="fixed top-0 inset-x-0 h-20 bg-gym-dark/90 backdrop-blur-md border-b border-white/5 z-50 flex items-center" id="nav_container">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with Egyptian bodybuilding gear icon */}
          <div 
            onClick={() => navigate("/")} 
            className="flex items-center space-x-2.5 rtl:space-x-reverse cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gym-accent flex items-center justify-center text-white rounded-2xl group-hover:scale-110 group-hover:bg-gym-orange transition-all duration-300">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg tracking-wider text-white uppercase leading-none">
                {language === 'ar' ? 'إيليت جيم' : 'ELITE GYM'}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-gym-accent uppercase font-bold leading-none mt-1">
                {language === 'ar' ? 'تأسس ٢٠٢٦' : 'AIN SHAMS 24/7'}
              </span>
            </div>
          </div>

          {/* Nav Items for Desktop */}
          <div className="hidden lg:flex items-center space-x-1 rtl:space-x-reverse">
            {navItems.map((item) => {
              const isActive = (item.path === "/" && location.pathname === "/") || (item.path !== "/" && location.pathname.startsWith(item.path));
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`relative font-semibold text-xs tracking-wider uppercase px-4 py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? "text-gym-accent bg-gym-accent/5 font-extrabold" 
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {language === "ar" ? item.ar : item.en}
                </button>
              );
            })}
          </div>

          {/* Quick Right Side Toolbar containing bilingual toggler and Portal links */}
          <div className="hidden lg:flex items-center space-x-3 rtl:space-x-reverse">
            
            {/* Language Flag Selector */}
            <button 
              onClick={handleToggleLanguage}
              className="flex items-center space-x-1.5 rtl:space-x-reverse text-[10px] font-bold uppercase py-2 px-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-white/70 cursor-pointer transition-all duration-200"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Simulated Auth controls */}
            {currentUser ? (
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                {isAdmin ? (
                  <button 
                    onClick={() => navigate("/admin")}
                    className="bg-gym-premium text-gym-dark font-display font-medium text-[10px] tracking-widest px-4 py-2.5 rounded-xl hover:scale-[1.03] transition-all duration-300 shadow-[0_0_15px_rgba(212,160,23,0.3)] cursor-pointer"
                  >
                    <span>
                      {language === 'ar' ? 'لوحة كابتن شريف' : 'ADMIN CONSOLE'}
                    </span>
                  </button>
                ) : (
                  <button 
                    onClick={() => navigate("/dashboard")}
                    className="bg-gym-accent text-white font-display font-medium text-[10px] tracking-widest px-4 py-2.5 rounded-xl hover:bg-gym-orange hover:scale-[1.03] transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.3)] cursor-pointer"
                  >
                    <span>
                      {language === 'ar' ? 'ملفي الرياضي' : 'MY PORTAL'}
                    </span>
                  </button>
                )}
                
                <button 
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="text-white/40 hover:text-white p-2"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setLoginModalOpen(true)}
                className="inline-flex items-center space-x-1.5 rtl:space-x-reverse bg-gym-accent hover:bg-gym-orange text-white font-display text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-xl hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(249,115,22,0.45)] transition-all duration-300 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>{language === 'ar' ? 'بورتال البطل' : 'MEMBER PORTAL'}</span>
                </span>
              </button>
            )}

          </div>

          {/* Hamburger button for Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-gym-accent transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </nav>

      {/* Mobile Drawer Menu Overlap */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-gym-dark/98 z-49 flex flex-col p-6 space-y-6 lg:hidden animate-fade-in border-t border-gray-900">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = (item.path === "/" && location.pathname === "/") || (item.path !== "/" && location.pathname.startsWith(item.path));
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-right rtl:text-left py-2 font-cairo text-lg font-bold border-b border-gray-900/60 ${
                    isActive ? "text-gym-accent" : "text-gray-300"
                  }`}
                >
                  {language === "ar" ? item.ar : item.en}
                </button>
              );
            })}
          </div>

          <div className="pt-6 flex flex-col space-y-4">
            
            {/* Native language flag selector */}
            <button 
              onClick={() => {
                handleToggleLanguage();
                setMobileMenuOpen(false);
              }}
              className="w-full justify-center flex items-center space-x-2 py-3 bg-white/5 rounded-lg border border-white/10 text-sm font-semibold text-gray-300"
            >
              <Globe className="w-5 h-5" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Portal buttons */}
            {currentUser ? (
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    navigate(isAdmin ? "/admin" : "/dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-gym-accent text-white py-3 rounded-lg font-display text-sm font-bold tracking-wider"
                >
                  {isAdmin ? (language === 'ar' ? 'لوحة المشرف' : 'ADMIN BOARD') : (language === 'ar' ? 'البوابة الرياضية' : 'MY PORTAL')}
                </button>
                <button 
                  onClick={() => {
                    logout();
                    navigate("/");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-red-950/20 border border-red-900/30 py-3 rounded-lg font-display text-sm font-bold text-red-500"
                >
                  {language === 'ar' ? 'تسجيل الخروج' : 'LOG OUT'}
                </button>
              </div>
            ) : (
              <button 
                onClick={() => {
                  setLoginModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gym-accent hover:bg-white text-white font-display text-sm tracking-widest font-bold py-3.5 rounded-lg flex items-center justify-center space-x-2"
              >
                <LogIn className="w-5 h-5" />
                <span>{language === 'ar' ? 'تسجيل دخول لوكر الأعضاء' : 'LOGIN TO LOCKERS'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Primary Layout Router switcher */}
      <main className="flex-1 pt-20">
        <Routes>
          <Route path="/" element={
            <div className="animate-fade-in">
              <HeroSection />

              {/* Embedded Active Widgets block center spacing */}
              <div className="bg-gym-dark py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
                    
                    {/* BMI Side widget span 2 */}
                    <div className="lg:col-span-2">
                      <BMICalculator />
                    </div>

                    {/* AI Advisor Chat bot span 3 */}
                    <div className="lg:col-span-3 text-right">
                      <AICoachChat />
                    </div>

                  </div>
                </div>
              </div>
            </div>
          } />

          <Route path="/about" element={<AboutView />} />
          <Route path="/programs" element={<ProgramsView />} />
          <Route path="/trainers" element={<TrainersView />} />
          <Route path="/gallery" element={<GalleryView />} />
          <Route path="/blogs" element={<BlogsView />} />
          <Route path="/blog" element={<Navigate to="/blogs" replace />} />
          <Route path="/contact" element={<ContactView />} />
          
          <Route path="/login" element={
            <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 animate-fade-in bg-gradient-to-b from-gym-dark/20 to-black/40">
              <div className="bg-gym-card border border-white/10 rounded-xl max-w-sm w-full p-8 space-y-6 relative shadow-2xl">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-gym-accent flex items-center justify-center text-white rounded-xl mx-auto shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                    <Dumbbell className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-wider text-white">
                    {language === 'ar' ? 'بوابة دخول الأبطال' : 'MEMBER ACCESS STATION'}
                  </h3>
                  <p className="text-[10px] font-sans text-white/50 uppercase">
                    {language === 'ar' ? 'يرجى تسجيل بيانات اشتراكك للدخول للوكر' : 'Enter details to monitor metrics'}
                  </p>
                </div>

                <div className="bg-black/40 p-4 border border-white/5 rounded-xl space-y-2 text-[10px] text-white/60 leading-normal">
                  <div className="font-bold text-gym-premium uppercase tracking-wider flex items-center gap-1 font-mono">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'ar' ? 'التجربة السريعة:' : 'PRESET INSTANT DEMO ACCOUNTS:'}</span>
                  </div>
                  <div className="space-y-1">
                    <div>
                      <span className="font-semibold text-white">1. {language === 'ar' ? 'كود اشتراك العضو البطل (sawy)' : 'Member Portal'}</span> 
                      <br /> 
                      <span className="font-mono text-gym-accent">Username:</span> <code className="bg-white/5 px-1 text-white select-all">m1</code> | <span className="font-mono text-gym-accent">Password:</span> <code className="bg-white/5 px-1 text-white select-all">b1</code>
                    </div>
                    <div className="pt-1.5 border-t border-white/5">
                      <span className="font-semibold text-white">2. {language === 'ar' ? 'كود المشرف كابتن شريف عثمان' : 'Admin Metrics Console'}</span> 
                      <br /> 
                      <span className="font-mono text-gym-accent">Username:</span> <code className="bg-white/5 px-1 text-white select-all">admin</code> | <span className="font-mono text-gym-accent">Password:</span> <code className="bg-white/5 px-1 text-white select-all">admin</code>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[9px] uppercase font-bold tracking-widest text-white/40 font-mono">
                      {language === 'ar' ? 'اسم المستخدم البطل' : 'Username'}
                    </label>
                    <input 
                      type="text" 
                      required
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono"
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[9px] uppercase font-bold tracking-widest text-white/40 font-mono">
                      {language === 'ar' ? 'كلمة المرور' : 'Password'}
                    </label>
                    <input 
                      type="password" 
                      required
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono"
                    />
                  </div>

                  {loginError && (
                    <p className="text-[10px] text-gym-accent font-semibold font-sans uppercase text-center">{loginError}</p>
                  )}

                  <button 
                    type="submit"
                    className="w-full bg-gym-accent font-display text-xs tracking-widest uppercase font-bold text-white py-4 rounded-xl hover:bg-gym-orange hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300 cursor-pointer"
                  >
                    {language === 'ar' ? 'سجل دخول واستكشف البورتال' : 'AUTHENTICATE & ENTER'}
                  </button>
                </form>
              </div>
            </div>
          } />

          <Route path="/dashboard" element={
            currentUser && !isAdmin ? <DashboardView /> : <Navigate to="/dashboard" replace />
          } />

          <Route path="/admin" element={
            currentUser && isAdmin ? <AdminDashboardView /> : <Navigate to="/login" replace />
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Professional Footer section */}
      <footer className="bg-gym-card border-t border-white/5 py-16 text-xs text-gray-400 mt-auto" id="footer_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-right md:text-left">
            
            {/* Grid 1: branding */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 justify-end md:justify-start rtl:space-x-reverse">
                <div className="w-8 h-8 bg-gym-accent flex items-center justify-center text-white rounded-xl">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <span className="font-display font-black text-xl text-white uppercase tracking-wider">
                  ELITE GYM
                </span>
              </div>
              <p className="font-sans text-xs text-white/50 leading-relaxed">
                {language === 'ar' 
                  ? "إيليت جيم لتأسيس القوة وتنسيق قوامك البدني على مدار ٢٤ ساعة طوال الأسبوع في عين شمس. أرخص أسعار الاشتراكات وأحدث الأجهزة المستوردة."
                  : "Cairo's continuous 24/7 unlimited access compound weights facility. Built with elite selectorized machinery, recreational tables, and pro training routines."}
              </p>
            </div>

            {/* Grid 2: landmarks and address directions */}
            <div className="space-y-4 font-cairo">
              <h4 className="text-sm font-display font-extrabold text-white uppercase tracking-widest">{language === 'ar' ? 'العنوان والمقر بالتفصيل' : 'OFFICIAL LOCATION'}</h4>
              <div className="space-y-3 text-xs text-gray-400">
                <div className="flex items-start space-x-2.5 justify-end md:justify-start rtl:space-x-reverse">
                  <MapPin className="w-4 h-4 text-gym-accent shrink-0 mt-0.5" />
                  <span>{t.landmarkDesc}</span>
                </div>
                <div className="flex items-start space-x-2.5 justify-end md:justify-start rtl:space-x-reverse">
                  <Compass className="w-4 h-4 text-gym-premium shrink-0 mt-0.5" />
                  <span>{t.landmarkDetail}</span>
                </div>
              </div>
            </div>

            {/* Grid 3: Operating schedule */}
            <div className="space-y-4 font-cairo">
              <h4 className="text-sm font-display font-extrabold text-white uppercase tracking-widest">{language === 'ar' ? 'مواعيد العمل الرسمية' : 'OPERATING HOURS'}</h4>
              <div className="space-y-2 text-xs text-gray-400">
                <div className="flex items-center space-x-2 justify-end md:justify-start rtl:space-x-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span className="font-mono text-[11px] font-bold text-white uppercase tracking-wider">{t.workingHoursValue}</span>
                </div>
                <p className="text-[10px] text-white/50 leading-relaxed">
                  {language === 'ar' ? 'سواء كنت طالب أو تعمل في فترات ليلية، أبواب الصالة مفتوحة دايماً لممارسة تمرينك.' : 'Locked-in absolute fitness operations for students, day shift fighters, and night shift weight-lifters.'}
                </p>
              </div>
            </div>

            {/* Grid 4: HOT WhatsApp hotline */}
            <div className="space-y-4">
              <h4 className="text-sm font-display font-extrabold text-white uppercase tracking-widest">{language === 'ar' ? 'الخط المباشر والشكاوى' : 'DIRECT HELPLINE'}</h4>
              <div className="space-y-3 font-sans">
                <div className="flex items-center space-x-2.5 justify-end md:justify-start rtl:space-x-reverse font-mono text-sm font-bold text-white">
                  <Phone className="w-4 h-4 text-gym-orange" />
                  <span>+20 10 06216301</span>
                </div>
                <a 
                  href="https://wa.me/201006216301?text=Ahlan%20Elite%20Gym!%20I%20have%20an%2520inquiry"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex bg-gym-accent/15 hover:bg-gym-accent border border-gym-accent/30 text-white font-display text-[9px] uppercase font-bold tracking-widest py-2 px-4 rounded-xl transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                >
                  {language === 'ar' ? 'إرسال WhatsApp خطير للمالك' : 'Text Team Direct'}
                </a>
              </div>
            </div>

          </div>

          {/* Bottom layout metadata and warning credits */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row md:items-center md:justify-between text-[11px] font-mono text-white/30 gap-4 text-center md:text-left">
            <p>© 2026 ELITE GYM (إيليت جيم). ALL ATHLETIC RIGHTS SECURED IN EGYPT.</p>
            <div className="flex justify-center md:justify-start space-x-4 rtl:space-x-reverse text-xs font-sans">
              <span>{language === 'ar' ? 'بجوار معهد المطرية وأسماك مرجان' : 'Ain Shams Elite Athletic Compound'}</span>
              <span>•</span>
              <span className="text-gym-accent font-bold uppercase hover:underline cursor-pointer" onClick={() => navigate("/login")}>
                {language === 'ar' ? 'التحكم الإداري المالي' : 'Audit login'}
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* Modern Credentials Login Popup Box */}
      {loginModalOpen && (
        <div className="fixed inset-0 bg-black/95 z-55 flex flex-col items-center justify-center p-4 backdrop-blur-md animate-fade-in">
          <div className="bg-gym-card border border-white/10 rounded-xl max-w-sm w-full p-8 space-y-6 relative shadow-2xl">
            
            {/* Absolute close */}
            <button 
              onClick={() => {
                setLoginModalOpen(false);
                setLoginError("");
              }}
              className="absolute top-4 right-4 w-8 h-8 text-white/40 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Core titles and logo */}
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-gym-accent flex items-center justify-center text-white rounded-xl mx-auto shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-black uppercase tracking-wider text-white">
                {language === 'ar' ? 'بوابة دخول الأبطال' : 'MEMBER ACCESS STATION'}
              </h3>
              <p className="text-[10px] font-sans text-white/50 uppercase">
                {language === 'ar' ? 'يرجى تسجيل بيانات اشتراكك للدخول للوكر' : 'Enter standard credentials to monitor metrics'}
              </p>
            </div>

            {/* Help preset tip panel box (Enables instant demo check-ins) */}
            <div className="bg-black/40 p-4 border border-white/5 rounded-xl space-y-2 text-[10px] text-white/60 leading-normal">
              <div className="font-bold text-gym-premium uppercase tracking-wider flex items-center justify-center gap-1 font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'حسابات تجريبية سريعة المفعول:' : 'QUICK INSTANT DEMO ACCOUNTS:'}</span>
              </div>
              <div className="space-y-1 text-center font-cairo">
                <div>
                  <span className="font-semibold text-white">1. {language === 'ar' ? 'بوابة العض البطل' : 'Member Portal'}</span> 
                  <br /> 
                  <span className="font-mono text-gym-accent">Username:</span> <code className="bg-white/5 px-1 text-white select-all">m1</code> | <span className="font-mono text-gym-accent">Password:</span> <code className="bg-white/5 px-1 text-white select-all">b1</code>
                </div>
                <div className="pt-1.5 border-t border-white/5">
                  <span className="font-semibold text-white">2. {language === 'ar' ? 'لوحة تحكم كابتن شريف عثمان' : 'Admin Metrics Console'}</span> 
                  <br /> 
                  <span className="font-mono text-gym-accent">Username:</span> <code className="bg-white/5 px-1 text-white select-all">admin</code> | <span className="font-mono text-gym-accent">Password:</span> <code className="bg-white/5 px-1 text-white select-all">admin</code>
                </div>
              </div>
            </div>

            {/* Core credentials form inside popup */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              <div className="space-y-1.5 text-right font-cairo">
                <label className="text-[9px] uppercase font-bold tracking-widest text-white/40 font-mono">
                  {language === 'ar' ? 'كود الاشتراك أو اسم المستخدم الاختياري' : 'Username'}
                </label>
                <input 
                  type="text" 
                  required
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono text-center"
                />
              </div>

              <div className="space-y-1.5 text-right font-cairo">
                <label className="text-[9px] uppercase font-bold tracking-widest text-white/40 font-mono">
                  {language === 'ar' ? 'كلمة المرور' : 'Password'}
                </label>
                <input 
                  type="password" 
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono text-center"
                />
              </div>

              {loginError && (
                <p className="text-[10px] text-gym-accent font-semibold font-sans uppercase text-center">{loginError}</p>
              )}

              <button 
                type="submit"
                className="w-full bg-gym-accent font-display text-xs tracking-widest uppercase font-bold text-white py-4 rounded-xl hover:bg-gym-orange hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300 cursor-pointer"
              >
                {language === 'ar' ? 'سجل دخول واستكشف البورتال' : 'AUTHENTICATE & ENTER'}
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
