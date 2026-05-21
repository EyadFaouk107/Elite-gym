import React, { useState } from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { Calendar, Target, Clock, Dumbbell, Award, Flame, ShieldAlert } from "lucide-react";

export const ProgramsView: React.FC = () => {
  const { language, setActiveTab } = useGym();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'muscle' | 'burn' | 'beginner' | 'women'>('all');

  const programsData = [
    {
      id: "p1",
      category: "muscle",
      title: "Hardcore Hypertrophy (الضخامة العضلية)",
      titleAr: "برنامج التضخيم وبناء الوحوش",
      description: "Heavy compound motions, optimal volume, and custom progressive targets designed to expand cross-sectional muscle area.",
      descriptionAr: "التركيز على التمارين المركبة بالأوزان الحرة مع زيادة تدريجية في الأحمال للحصول على حجم عضلي جبار وأوزان أثقل.",
      goals: ["Add 5-8kg lean mass", "Increase bench, squat & deadlift depth", "Incorporate local Cairo nutrition plans"],
      goalsAr: ["زيادة ٥-٨ كجم كتلة عضلية صافية", "زيادة القوة البدنية الإجمالية بنسبة ٣٠٪", "خطة وجبات اقتصادية مدعمة بالبروتين"],
      duration: "12 Weeks",
      durationAr: "١٢ أسـبوعاً",
      trainer: "Captain Sherif Osman",
      trainerAr: "كابتن شريف عثمان",
      schedule: {
        en: ["Sat: Heavy Push (Chest/Shoulders/Triceps)", "Mon: Heavy Pull (Back/Traps/Biceps)", "Wed: Quad Focus Legs + Abs", "Thu: Upper Body Hypertrophy Volume"],
        ar: ["السبت: دفع ثقيل (بنش وأكتاف وتراي)", "الإثنين: سحب ثقيل (ظهر وباي وترابيس)", "الأربعاء: فخذ أمامي وخلفي وبطن", "الخميس: تمرين علوي حجم مكثف وضخ دماوي"]
      }
    },
    {
      id: "p2",
      category: "burn",
      title: "Metabolic Shred & Sculpt (حرق الدهون وتنشيف العضل)",
      titleAr: "برنامج التنشيف السوبر وحرق الدهون",
      description: "Aggressive fat melting combined with muscle retention. High cardiovascular spikes blended with metabolic lifting circuits.",
      descriptionAr: "حرق دهون الجسم والتخلص من ترهلات البطن والخصر مع الحفاظ التام على عضلاتك وزيادة صلابتها.",
      goals: ["Reduce body fat by 6-10%", "Boost VO2 Max capability", "Tear through stubborn Egyptian visceral fat zones"],
      goalsAr: ["تخسيس مابين ٨ لـ ١٢ كيلو دهون", "تحسين النفس والياقة القلبية بشكل غير مسبوق", "التركيز على مناطق الدهون العنيدة بالبطن والأرداف"],
      duration: "8 Weeks",
      durationAr: "٨ أسـابيع",
      trainer: "Coach Yasmin El-Attar",
      trainerAr: "كوتش ياسمين العطار",
      schedule: {
        en: ["Sun: HIIT Sprints + Full Body Circuit", "Tue: MetCon Kettlebell & DB Burner", "Thu: Steady State Cardio + Core Integrity"],
        ar: ["الأحد: كارديو متقطع HIIT + جنرال سوبر", "الثلاثاء: دوائر تحمل وبيلاتس وعض جائر", "الخميس: مشي سريع منحدر + تمرين بطن وجوانب"]
      }
    },
    {
      id: "p3",
      category: "women",
      title: "Empower Tone & Shape (قوة ورشاقة للسيدات)",
      titleAr: "جدول الرشاقة ونحت القوام للسيدات",
      description: "Glute development, posture corrections, torso shaping, and functional flexibility in a high-privacy welcoming structure.",
      descriptionAr: "نحت قوام السيدات، تنسيق منطقة الخصر والأفخاذ، وتقوية العضلات لتحسين اللياقة والحيوية اليومية.",
      goals: ["Accentuate muscle tone without bulk", "Spike metabolic active tissue ratios", "Enhance confidence, stamina, and posture"],
      goalsAr: ["شد ونحت الجسم بالكامل وقوام متميز", "زيادة معدل حرق السعرات اليومي بأمان", "زيادة الحيوية والنشاط والتخلص من الخمول"],
      duration: "8 Weeks",
      durationAr: "٨ أسـابيع",
      trainer: "Coach Yasmin El-Attar",
      trainerAr: "كوتش ياسمين العطار",
      schedule: {
        en: ["Sat: Glutes, Hamstrings & Calf Lift", "Mon: Back, Rear Delts & CORE Stability", "Wed: Full Body Circuit + Intensive Aerobic Finish"],
        ar: ["السبت: تمارين الجزء السفلي (أفخاذ ومؤخرة)", "الإثنين: تقوية الظهر وتعديل القوام والبطن", "الأربعاء: شد وتنشيط عضلات الجسم كامل بمقاومة خفيفة"]
      }
    },
    {
      id: "p4",
      category: "beginner",
      title: "Zero-to-Hero Athletic Foundation (تأسيس المبتدئين)",
      titleAr: "برنامج الانطلاقة الكبرى وتأسيس المبتدئين",
      description: "Master baseline barbell patterns, machine biomechanics, and structural physical joint endurance with zero ego lifting.",
      descriptionAr: "تعليم التكنيك السليم لجميع الأجهزة والبار الحر لحماية المفاصل للمبتدئين وبناء أساس حقيقي صلب دون إصابات.",
      goals: ["Establish perfect biomechanics", "Prepare tendons & ligaments for heavier loads", "Inculcate positive mental gym consistency habits"],
      goalsAr: ["إتقان زوايا التمارين والأجهزة بالكامل", "تقوية المفاصل والأوتار لاستقبال أوزان أثقل", "التعود والالتزام بالجو الرياضي والانتظام الأسبوعي"],
      duration: "6 Weeks",
      durationAr: "٦ أسـابيع",
      trainer: "Captain Ahmed Ramzy",
      trainerAr: "كابتن أحمد رمزي",
      schedule: {
        en: ["Sat: Full Body Basics (A)", "Mon: Full Body Basics (B)", "Wed: Cardiovascular Endurance & Core Focus"],
        ar: ["السبت: تمرين جنرال شامل (أجهزة زوايا أ)", "الإثنين: تمرين جنرال شامل (أجهزة زوايا ب)", "الأربعاء: زيادة لياقة ونفس وكارديو تفاعلي مع بطن"]
      }
    }
  ];

  const filteredPrograms = selectedCategory === 'all' 
    ? programsData 
    : programsData.filter(p => p.category === selectedCategory);

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block bg-gym-accent/10 border border-gym-accent/40 px-4 py-1.5 rounded-xl text-xs font-bold text-gym-accent uppercase tracking-widest">
            {language === 'ar' ? 'منهجية إيليت جيم الرياضية' : 'ELITE GYM BLUEPRINTS'}
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight uppercase">
            {language === 'ar' ? 'البرامج الرياضية التخصصية' : 'ELITE WORKOUT PROGRAMS'}
          </h1>
          <p className="text-gray-400 font-cairo text-sm md:text-base max-w-2xl mx-auto">
            {language === 'ar' 
              ? "خطط مجهزة بذكاء ومصممة بدقة لتناسب كل المستويات والوحوش، مدعمة بجداول مفصلة وتمارين ومتابعة مجانية."
              : "Bespoke programs crafted by our top-ranking trainers. Stop blindly lifting and start executing verified athletic science."}
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'all', en: 'All Plans', ar: 'كل البرامج' },
            { id: 'muscle', en: 'Muscle Hypertrophy', ar: 'ضخامة وبناء عضلات' },
            { id: 'burn', en: 'Fat Burn & Shred', ar: 'تنشيف وحرق دهون' },
            { id: 'women', en: 'Women Conditioning', ar: 'قوام الرشاقة (سيدات)' },
            { id: 'beginner', en: 'Beginner Foundations', ar: 'تأسيس المبتدئين' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-5 py-2.5 rounded-xl font-cairo text-xs font-bold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gym-accent text-white shadow-[0_4px_15px_rgba(249,115,22,0.4)]'
                  : 'bg-gym-card border border-white/5 text-gray-400 hover:text-white hover:border-gym-accent/30'
              }`}
            >
              {language === 'ar' ? cat.ar : cat.en}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPrograms.map((prog) => (
            <div 
              key={prog.id}
              className="bg-gym-card border border-white/5 rounded-xl p-6 md:p-8 flex flex-col justify-between hover:border-gym-accent/40 transition-all duration-300 relative group"
            >
              {/* Hot glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-gym-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>

              <div>
                {/* Category tags */}
                <span className="inline-block bg-gym-accent/10 text-gym-accent text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-xl">
                  {prog.category.toUpperCase()}
                </span>

                <h3 className="text-2xl md:text-3xl font-display font-black mb-3 text-white uppercase tracking-tight group-hover:text-gym-accent transition-colors duration-200">
                  {language === 'ar' ? prog.titleAr : prog.title}
                </h3>

                <p className="text-sm text-gray-400 font-cairo mb-6 leading-relaxed">
                  {language === 'ar' ? prog.descriptionAr : prog.description}
                </p>

                {/* Scope goals */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-xs text-gym-premium font-extrabold uppercase tracking-widest flex items-center mb-3">
                    <Target className="w-4 h-4 mr-1.5 rtl:ml-1.5 rtl:mr-0" />
                    {language === 'ar' ? 'أهداف هذا البرنامج الرئيسية:' : 'Primary Milestones:'}
                  </h4>
                  {(language === 'ar' ? prog.goalsAr : prog.goals).map((goal, i) => (
                    <div key={i} className="flex items-start text-xs text-gray-300 font-cairo space-x-2 rtl:space-x-reverse">
                      <span className="text-gym-accent mt-0.5">•</span>
                      <span>{goal}</span>
                    </div>
                  ))}
                </div>

                {/* Routine split */}
                <div className="bg-gym-dark/60 rounded-lg p-4 border border-gray-800/60 mb-8">
                  <h4 className="text-xs text-white font-black tracking-wider uppercase flex items-center mb-3 border-b border-gray-800 pb-1.5">
                    <Calendar className="w-4 h-4 mr-1.5 text-gym-orange rtl:ml-1.5 rtl:mr-0" />
                    {language === 'ar' ? 'تقسيم جدول التمارين الأسبوعي:' : 'Weekly Execution Split:'}
                  </h4>
                  <div className="space-y-2">
                    {(language === 'ar' ? prog.schedule.ar : prog.schedule.en).map((day, dIdx) => (
                      <div key={dIdx} className="text-[11px] font-mono font-medium text-gray-400 flex justify-between">
                        <span>{day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer section */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-800/80 pt-6">
                <div className="flex items-center space-x-3 rtl:space-x-reverse self-start">
                  <div className="w-10 h-10 rounded-full bg-gym-accent/10 border border-gym-accent/30 flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-gym-accent" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                      {language === 'ar' ? 'المدرب المسؤول' : 'Head Coach In Charge'}
                    </div>
                    <div className="text-xs font-bold text-gray-200">
                      {language === 'ar' ? prog.trainerAr : prog.trainer}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 rtl:space-x-reverse w-full sm:w-auto">
                  <div className="text-right rtl:text-left hidden sm:block">
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                      {language === 'ar' ? 'المدة الكلية' : 'Full Duration'}
                    </div>
                    <div className="text-xs font-mono font-bold text-gym-premium">
                      {language === 'ar' ? prog.durationAr : prog.duration}
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveTab('membership')}
                    className="flex-1 sm:flex-none bg-gym-accent hover:bg-gym-orange hover:scale-[1.03] text-white font-display uppercase tracking-wider text-xs font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.3)] focus:outline-none cursor-pointer"
                  >
                    {language === 'ar' ? 'اشترك وابدأ فوراً' : 'Activate Plan'}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Student Special Notice banner */}
        <div className="bg-gradient-to-r from-gym-accent/10 via-gym-dark to-gym-orange/5 border border-white/5 rounded-xl p-6 mt-16 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <ShieldAlert className="w-12 h-12 text-gym-accent shrink-0 animate-pulse" />
          <div className="space-y-1 text-center md:text-left rtl:md:text-right">
            <h4 className="text-lg font-display font-black uppercase text-white tracking-wider">
              {language === 'ar' ? 'عروض وباقات خاصة لطلبة الكليات والمدارس!' : 'STUDENT SPECIAL ATHLETIC PRIVILEGES'}
            </h4>
            <p className="text-xs text-mute font-sans">
              {language === 'ar' 
                ? "عشان إحنا بجوار معهد المطرية وعين شمس، بنوفر خصم خاص لطلاب المدارس والمعاهد والكليات على كافة فترات الدخول ٢٤ ساعة. اسأل الكابتن على الباب أو تواصل واتساب."
                : "Located right next to the Matareya Institute, we offer bespoke discounts for school and university students with full 24/7 unlimited gym and tennis access. Show your ID on door!"}
            </p>
          </div>
          <a 
            href="https://wa.me/201006216301" 
            target="_blank" 
            className="bg-white text-gym-dark hover:bg-gym-orange hover:text-white shrink-0 font-display font-bold text-xs px-5 py-3 rounded-xl uppercase transition-all duration-200 hover:scale-[1.03]"
          >
            {language === 'ar' ? "خصم الطلبة" : "STUDENT OFFER"}
          </a>
        </div>

      </div>
    </div>
  );
};
