import React, { useState, useEffect } from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { ShieldCheck, Dumbbell, Award, Flame, Trophy, Play, CheckCircle } from "lucide-react";

export const HeroSection: React.FC = () => {
  const { language, setLanguage, setActiveTab, addLead } = useGym();
  const t = copy[language];

  // Animated counters
  const [membersCount, setMembersCount] = useState(0);
  const [trainersCount, setTrainersCount] = useState(0);
  const [machinesCount, setMachinesCount] = useState(0);
  const [storiesCount, setStoriesCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const intervalTime = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setMembersCount(Math.min(Math.floor((500 / steps) * step), 500));
      setTrainersCount(Math.min(Math.floor((12 / steps) * step), 12));
      setMachinesCount(Math.min(Math.floor((150 / steps) * step), 150));
      setStoriesCount(Math.min(Math.floor((320 / steps) * step), 320));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="hero-root" className="relative w-full overflow-hidden bg-gym-dark min-h-screen pt-16 flex flex-col justify-between">
      {/* Cinematic background with high contrast abstract dark shapes and red ambient glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gym-accent/15 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-gym-orange/10 blur-[150px]"></div>
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#FFF 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
      </div>

      {/* Main hero block */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-24 pb-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Texts Column */}
        <div className="flex flex-col space-y-6 text-center lg:text-left rtl:lg:text-right">
          
          {/* Glowing 24/7 badge */}
          <div className="inline-flex items-center self-center lg:self-start bg-gym-accent/10 border border-gym-accent/30 rounded-full px-4 py-1.5 text-xs text-gym-accent font-semibold tracking-wide uppercase shadow-[0_0_15px_rgba(229,0,43,0.1)]">
            <span className="w-2.5 h-2.5 rounded-full bg-gym-accent animate-ping mr-2 rtl:ml-2 rtl:mr-0"></span>
            {language === 'ar' ? 'البوابة مفتوحة للبطل ٢٤ ساعة طوال الأسبوع' : '24/7 Premium Unlimited Ingress'}
          </div>

          {/* Aggressive Headings */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight leading-none text-white uppercase select-none">
            {language === 'ar' ? (
              <>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">ماتضيعش وقت</span>
                <span className="block text-gym-accent text-glow">اتمرن حديد</span>
              </>
            ) : (
              <>
                NO TIME FOR <span className="text-gym-accent">EXCUSES</span>
              </>
            )}
          </h1>

          <p className="text-lg md:text-2xl font-cairo text-gray-400 font-light max-w-xl mx-auto lg:mx-0">
            {t.tagline}
          </p>

          <p className="text-sm md:text-base text-gray-500 font-sans tracking-wide max-w-lg mx-auto lg:mx-0">
            {language === 'ar' 
              ? "صالة إيليت جيم الفاخرة بعين شمس، مجهزة بـ ١٥٠+ جهاز مستورد، دنابل وأوزان حرة كاملة، ومنطقة ترفيهية ممتازة لتحديات تنس الطاولة. اتمرن مع أبطال القاهرة بأسعار تناسب ميزانيتك وبدون رسوم خفية!"
              : "Egypt's ultimate high-octane 24/7 mixed gym. Complete with premium strength tracks, a custom recreational Table Tennis arena, and East Cairo's certified pro coaching staff."}
          </p>

          {/* Action Call to Action */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 rtl:sm:space-x-reverse justify-center lg:justify-start pt-4 font-sans">
            <button 
              onClick={() => setActiveTab('programs')}
              className="bg-gym-accent text-white font-display text-xl tracking-wider uppercase px-8 py-4 rounded-xl hover:bg-gym-orange hover:scale-[1.03] transition-all duration-300 glow-orange font-bold cursor-pointer"
            >
              <span>{t.ctaJoinNow}</span>
            </button>
            
            <a 
              href="https://wa.me/201006216301" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border border-white/10 bg-white/5 text-white font-display text-xl tracking-wider uppercase px-8 py-4 rounded-xl hover:border-gym-accent hover:bg-gym-accent/5 hover:scale-[1.03] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{t.ctaWhatsApp}</span>
            </a>
            
            <button 
              onClick={() => setActiveTab('contact')}
              className="border border-white/5 text-white/50 hover:text-white hover:border-white/20 px-6 py-4 rounded-xl font-sans text-xs uppercase tracking-widest transition-all duration-200 cursor-pointer"
            >
              {t.landmarkDetail}
            </button>
          </div>

          {/* Security & safety banner */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 text-xs text-white/40">
            <span className="flex items-center"><ShieldCheck className="w-4 h-4 text-gym-premium mr-1 rtl:ml-1 rtl:mr-0" /> {language === 'ar' ? 'بيئة آمنة ١٠٠٪ ومريحة وحيوية' : '100% Secure & Friendly environment'}</span>
            <span className="flex items-center"><Dumbbell className="w-4 h-4 text-gym-accent mr-1 rtl:ml-1 rtl:mr-0" /> {language === 'ar' ? 'مشترك رجال وسيدات' : 'Mixed Gym (Men / Women)'}</span>
            <span className="flex items-center"><Award className="w-4 h-4 text-gym-orange mr-1 rtl:ml-1 rtl:mr-0" /> {language === 'ar' ? 'سعر اقتصادي بلا تعقيدات' : 'Affordable Membership Guarantee'}</span>
          </div>

        </div>

        {/* Visual Right Column (Cinematic Bento layout card) */}
        <div className="relative w-full h-[350px] sm:h-[450px] lg:h-[550px] rounded-xl overflow-hidden border border-white/5 bg-white/[0.03] flex flex-col justify-end p-6 group">
          
          {/* Overlay gradient background image (Unsplash curated high contrast athletic training) */}
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80" 
            alt="Cairo Elite Gym Athletics Training"
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            referrerPolicy="no-referrer"
          />

          {/* High visibility orange back drop overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gym-dark via-gym-dark/30 to-transparent pointer-events-none"></div>

          {/* Ambient orange neon lighting from the bottom right */}
          <div className="absolute bottom-0 right-0 w-[200px] h-[200px] bg-gym-accent/35 rounded-full blur-[80px] pointer-events-none"></div>

          {/* Front interactive components */}
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center bg-gym-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Flame className="w-3 h-3 mr-1 animate-pulse" /> {language === 'ar' ? 'القاهرة عين شمس' : "EAST CAIRO'S RAW ENERGY"}
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white leading-tight uppercase">
              {language === 'ar' ? 'ابدأ تحول عضلاتك وعيش بروح البطل' : 'BUILD METABOLIC POWER'}
            </h2>

            <p className="text-sm text-white/70 font-sans">
              {language === 'ar'
                ? "درب جسمك في بيئة محفزة. أوزان حرة كاملة، دنابل، تجهيزات تهوية وتكييف، ومنطقة ترفيهية ممتازة لتنس الطاولة لتصفية ذهنك بعد التمرين."
                : "A world of state-of-the-art weights, cross-training racks, and a relaxing table tennis zone to cool down and hang out."}
            </p>

            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border border-gym-dark" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="member" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border border-gym-dark" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="member" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border border-gym-dark" src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80" alt="member" referrerPolicy="no-referrer" />
              </div>
              <span className="text-xs text-white/50 font-sans">
                {language === 'ar' ? "انضم لـ ٥٠٠+ بطل هانئ بلياقتهم معنا" : "Join 500+ active Cairo members"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Counts / Stats ribbon section */}
      <div className="relative z-10 w-full bg-white/[0.02] border-y border-white/5 py-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {/* Stat Row 1 */}
            <div className="space-y-1">
              <div className="text-4xl sm:text-6xl font-display font-extrabold text-gym-accent flex items-center justify-center">
                <span>{membersCount}</span>
                <span className="text-lg ml-0.5 text-white font-bold font-sans">+</span>
              </div>
              <div className="text-xs sm:text-sm font-cairo font-semibold text-gray-400 uppercase tracking-widest">{t.statsMembers}</div>
            </div>

            {/* Stat Row 2 */}
            <div className="space-y-1">
              <div className="text-4xl sm:text-6xl font-display font-extrabold text-gym-premium flex items-center justify-center">
                <span>{trainersCount}</span>
                <span className="text-lg ml-0.5 text-white font-bold font-sans">+</span>
              </div>
              <div className="text-xs sm:text-sm font-cairo font-semibold text-gray-400 uppercase tracking-widest">{t.statsTrainers}</div>
            </div>

            {/* Stat Row 3 */}
            <div className="space-y-1">
              <div className="text-4xl sm:text-6xl font-display font-extrabold text-gym-orange flex items-center justify-center">
                <span>{machinesCount}</span>
                <span className="text-lg ml-0.5 text-white font-bold font-sans">+</span>
              </div>
              <div className="text-xs sm:text-sm font-cairo font-semibold text-gray-400 uppercase tracking-widest">{t.statsMachines}</div>
            </div>

            {/* Stat Row 4 */}
            <div className="space-y-1">
              <div className="text-4xl sm:text-6xl font-display font-extrabold text-white flex items-center justify-center">
                <span>{storiesCount}</span>
                <span className="text-lg ml-0.5 text-gym-accent font-bold font-sans">+</span>
              </div>
              <div className="text-xs sm:text-sm font-cairo font-semibold text-gray-400 uppercase tracking-widest">{t.statsStories}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
