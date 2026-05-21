import React from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { Award, ShieldCheck, Dumbbell, Compass, Users, Smile } from "lucide-react";

export const AboutView: React.FC = () => {
  const { language } = useGym();
  const t = copy[language];

  // Specific timeline checkpoints representing our history in East Cairo / Ain Shams
  const timelineEvents = language === 'ar' ? [
    { year: "٢٠٢١", title: "البداية والانطلاقة", desc: "بدأنا بصالة حديد صغيرة في عين شمس مجهزة بأجهزة مستوردة قوية وعزيمة تدريب حقيقية لإبراز الأبطال المحليين." },
    { year: "٢٠٢٣", title: "التحول لـ ٢٤ ساعة", desc: "بسبب ضغوط عمل الشباب والطلبة، اتخذنا قرار تاريخي بتحويل الجيم للعمل ٢٤ ساعة متواصل طوال أيام الأسبوع بلا أي إجازات." },
    { year: "٢٠٢٥", title: "التوسع وإضافة الترفيه", desc: "قمنا بزيادة مساحة تمرين الكارديو، وجلبنا أحدث أجهزة السحب والتنشيف السويدي، وافتتحنا منطقة تنس الطاولة الرائعة." },
    { year: "٢٠٢٦", title: "مستقبل اللياقة بمصر", desc: "نتبنى تداخل الذكاء الاصطناعي مع التدريب البدني عبر تقديم كابتن شريف عثمان الذكي لخدمة الأبطال ٢٤ ساعة." }
  ] : [
    { year: "2021", title: "The Ain Shams Origins", desc: "Launched as a focused localized iron-lifting gym in East Cairo, emphasizing real heavy compound weights and functional setups." },
    { year: "2023", title: "Pioneering 24/7 Access", desc: "To support students and night-shift workers, we became Cairo's first fully staffed continuous 24/7 access facility." },
    { year: "2025", title: "Multi-Zone expansion", desc: "Expanded floor plans to isolate heavy cardios and free-weights, and initiated our community Table Tennis arenas." },
    { year: "2026", title: "Aesthetic Body AI Era", desc: "We deploy algorithmic coaching helpers to assist our champions with diet structures even when they are training at 4:00 AM." }
  ];

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Story Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Aesthetic cinematic cover */}
          <div className="relative h-[450px] rounded-xl overflow-hidden border border-white/5 group">
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80" 
              alt="Elite Gym raw workout atmosphere" 
              className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-102 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Absolute overlay tag */}
            <div className="absolute inset-0 bg-gradient-to-t from-gym-dark to-transparent opacity-60"></div>
            
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="bg-gym-accent/20 border border-gym-accent/30 text-white font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-xl">
                AIN SHAMS, EAST CAIRO
              </span>
              <h3 className="text-3xl font-display font-medium text-white uppercase tracking-wider">
                {language === 'ar' ? 'مصنع الأبطال بالشرق الأوسط' : 'RAW BODYBUILDING CULTURE'}
              </h3>
            </div>
          </div>

          {/* Texts of history */}
          <div className="space-y-6">
            <div className="inline-block bg-gym-accent/10 border border-gym-accent/30 px-4 py-1.5 rounded-xl text-[11px] font-mono font-bold text-gym-accent uppercase tracking-widest">
              {language === 'ar' ? 'قصتنا وقيمنا التدريبية' : 'OUR LIFTING MANIFESTO'}
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-medium uppercase text-glow leading-tight">
              {language === 'ar' ? 'طاقة ٢٤ ساعة بلا كسل وإيليت جيم غير عادي' : 'NOT YOUR TYPICAL SOFT FITNESS CENTER'}
            </h2>

            <p className="text-sm text-white/55 font-sans leading-relaxed text-gray-400">
              {language === 'ar' 
                ? 'إيليت جيم لم يتأسس ليكون صالة لياقة هادئة ومكيفة لترفيه الكسالى؛ إيليت جيم تأسس للأبطال وللشباب والطلاب المقاتلين الذين يقدرون قيمة التدريب الحقيقي وبناء الأجسام المثالية. نوفر لك أفضل الأجهزة الرياضية والآلات مستوردة بأرخص الأسعار مع أقصى اشتراكات مرنة ٢٤ ساعة.'
                : 'Elite Gym is not built for gentle warm-ups. We operate as East Cairo’s aggressive, heavy-duty physical conditioning plant. Our doors never lock, our tracks never stop, and our trainers are certified professionals who respect your grit and your financial budget.'}
            </p>

            {/* Core Values columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              
              <div className="flex items-start space-x-3.5 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gym-accent shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-medium text-white uppercase tracking-wider">{language === 'ar' ? 'رؤيتنا البدنية' : 'Mission Integrity'}</h4>
                  <p className="text-xs text-white/50 font-sans mt-1">
                    {language === 'ar' ? 'توفير فرصة بناء أجسام حديدية مثالية لكل الفئات بأسعار معقولة للغاية.' : 'Democratizing high-caliber bodybuilding and nutrition layouts without premium markups.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gym-premium shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-medium text-white uppercase tracking-wider">{language === 'ar' ? 'مجتمع ترفيهي مترابط' : 'Recreational Bond'}</h4>
                  <p className="text-xs text-white/50 font-sans mt-1">
                    {language === 'ar' ? 'منطقة ترفيه مجهزة بلعبة تنس طاولة فخمة لعمل مباريات وتحديات قوية بعد الحديد.' : 'A spacious rest arena hosting robust table tennis matchups to relax your nervous system.'}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Dynamic interactive Timeline representation step metrics */}
        <div className="space-y-16">
          <div className="text-center space-y-4">
            <span className="bg-white/5 border border-white/10 text-white/60 text-[10px] font-mono uppercase font-bold tracking-widest px-3 py-1 rounded-xl">
              HISTORICAL TIMELINE
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium uppercase text-center">
              {language === 'ar' ? 'مراحل نمو إيليت جيم عبر السنين' : 'THE HISTORIC EVOLUTION'}
            </h2>
          </div>

          {/* Desktop Timeline lines */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Horizontal line layout indicator on desktop */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-gym-accent via-gym-premium to-gym-orange opacity-40 z-0"></div>

            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="bg-white/[0.03] border border-white/5 rounded-xl p-6 space-y-4 relative z-10 hover:border-gym-accent/30 transition-colors duration-250 backdrop-blur-sm">
                {/* Year Badge */}
                <div className="w-14 h-14 rounded-xl bg-gym-dark border border-gym-accent/40 flex items-center justify-center mx-auto shadow relative">
                  <span className="font-mono text-xs font-black text-white">{evt.year}</span>
                </div>
                
                <div className="text-center space-y-2">
                  <h4 className="text-sm font-display font-medium text-white uppercase tracking-wider">{evt.title}</h4>
                  <p className="text-xs text-white/50 font-sans leading-relaxed">{evt.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Egyptian Gym Brand USP Section */}
        <div className="bg-white/[0.03] border border-white/5 p-8 rounded-xl md:p-12 relative overflow-hidden flex flex-col items-center text-center backdrop-blur-sm">
          <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gym-accent/15 border border-gym-accent/30 text-gym-accent text-[9px] font-bold uppercase tracking-widest px-4 py-1 rounded-xl">
            THE ATHLETIC LAW OF ELITE GYM
          </div>
          
          <Dumbbell className="w-10 h-10 text-gym-accent mb-6" />

          <h3 className="text-2xl md:text-4xl font-display font-medium text-white uppercase tracking-wider max-w-2xl leading-tight">
            {language === 'ar' 
              ? 'إنضم إلينا الآن يا بطل وابدأ قصة تحولك البدني الحقيقية معنا في عين شمس!' 
              : 'JOIN THE ATHLETIC REBEL COMMUNITY & CONQUER YOUR WEAKNESS NOW!'
            }
          </h3>

          <p className="text-xs md:text-sm text-white/55 font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            {language === 'ar' 
              ? 'صالتنا الرياضية بانتظارك ٢٤ ساعة طوال أيام الأسبوع بلا أي عطلات. كباتن معتمدين مع برامج غذائية تفصيلية وهدف بدني واضح ليكون معك طوال التمرين.'
              : 'Our gates never close. Cairo’s raw bodybuilders, powerlifters, and casual champions train here in harmony under IFBB certified trainers. Claim your complimentary pass and step onto the floor.'}
          </p>
        </div>

      </div>
    </div>
  );
};
