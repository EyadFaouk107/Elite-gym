import React from "react";
import { useGym } from "../GymContext";
import { Award, ShieldCheck, CheckCircle2, MessageCircle, Star, Sparkles } from "lucide-react";

export const TrainersView: React.FC = () => {
  const { trainers, language } = useGym();

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-block bg-gym-accent/10 border border-gym-accent/40 px-4 py-1.5 rounded-xl text-xs font-bold text-gym-accent uppercase tracking-widest">
            {language === 'ar' ? 'نخبة التدريب الرياضي بمصر' : 'THE ATHLETIC ELITE'}
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase">
            {language === 'ar' ? 'طاقم التدريب والبطولة' : 'ELITE GYM COACHING STAFF'}
          </h1>
          <p className="text-gray-400 font-cairo text-sm md:text-base max-w-xl mx-auto">
            {language === 'ar' 
              ? "مدربين دوليين معتمدين واقفين معاك في الصالة ٢٤ ساعة لخدمتك، تخطيط تمرينك، وتصميم نظام تغذيتك لضمان تحقيق هدفك."
              : "Stop wasting months doing random training. Work with Cairo's most strict, motivational, and award-winning athletic coaches."}
          </p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trObj) => (
            <div 
              key={trObj.id} 
              className="bg-gym-card border border-white/5 rounded-xl overflow-hidden hover:border-gym-accent/50 transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image & rating block */}
              <div className="relative h-[320px] overflow-hidden bg-gym-dark">
                <img 
                  src={trObj.image} 
                  alt={trObj.name} 
                  className="w-full h-full object-cover grayscale contrast-115 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating score badge */}
                <span className="absolute top-4 left-4 bg-gym-dark/80 backdrop-blur border border-gym-premium/50 text-gym-premium text-[11px] font-mono font-bold px-3 py-1 rounded-full flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-gym-premium text-gym-premium" />
                  <span>5.0</span>
                </span>

                {/* Success metrics badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-gym-accent/90 to-gym-orange/90 backdrop-blur px-4 py-2 rounded-xl border border-white/10 flex items-center justify-between shadow-lg">
                  <div className="text-[10px] text-white/80 uppercase font-bold tracking-widest">
                    {language === 'ar' ? 'معدل النجاح المثبت' : 'Success Ratio'}
                  </div>
                  <div className="text-xs font-mono font-black text-white">
                    {trObj.successRates}
                  </div>
                </div>
              </div>

              {/* Bio block */}
              <div className="p-6 md:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-black text-white tracking-wide uppercase group-hover:text-gym-accent transition-colors duration-200">
                    {language === 'ar' ? trObj.nameAr : trObj.name}
                  </h3>
                  
                  <div className="text-xs font-semibold text-gym-premium uppercase tracking-widest flex items-center">
                    <Sparkles className="w-3.5 h-3.5 mr-1.5 text-gym-premium rtl:ml-1.5 rtl:mr-0 shrink-0" />
                    <span>{language === 'ar' ? trObj.specializationAr : trObj.specialization}</span>
                  </div>

                  <p className="text-xs font-cairo text-gray-400">
                    <span className="font-bold text-gray-300 uppercase">{language === 'ar' ? 'الخبرة العملية: ' : 'Floor Experience: '}</span>
                    {language === 'ar' ? trObj.experienceAr : trObj.experience}
                  </p>
                </div>

                {/* Certifications and credentials list */}
                <div className="border-t border-gray-800/80 pt-4 space-y-2.5">
                  <h4 className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest">
                    {language === 'ar' ? 'الشهادات والاعتمادات الدولية:' : 'Credentials & Certifications:'}
                  </h4>
                  <div className="space-y-1.5">
                    {(language === 'ar' ? trObj.certificationsAr : trObj.certifications).map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-gray-300 font-cairo">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gym-accent shrink-0" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Trigger */}
                <div className="pt-6">
                  <a 
                    href={`https://wa.me/201006216301?text=Ahlan%20Elite%20Gym!%20I%20want%20to%20book%20a%20private%201-on-1%20VIP%20coaching%20with%20${encodeURIComponent(trObj.name)}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-gym-card border border-gym-accent hover:bg-gym-orange hover:border-gym-orange text-white font-display text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                    <span>{language === 'ar' ? `احجز مع كابتن ${trObj.nameAr.split(" ")[1]}` : `Book 1-on-1 Session`}</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Custom VIP Coaching Banner notice */}
        <div className="bg-gym-card border border-white/5 rounded-xl p-8 mt-20 text-center space-y-4 max-w-4xl mx-auto shadow-xl relative block animate-pulse">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gym-premium text-gym-dark text-[10px] font-black tracking-widest uppercase px-4 py-1 rounded-xl">
            VIP ELITE ACCESS
          </div>
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-wider">
            {language === 'ar' ? 'هل مهتم بتدريب ومتابعة شخصية خاصة VIP؟' : 'INTERESTED IN PRIVATE VIP TRANSFORMATION?'
            }
          </h3>
          <p className="text-xs md:text-sm text-gray-400 font-cairo max-w-xl mx-auto">
            {language === 'ar' 
              ? 'برنامج المتابعة التدريبية والتغذية الخاصة الكاملة يشمل قياسات InBody تفصيلية يومية، اتصال مباشر بالمدرب، ومتابعة دقيقة على مدار الساعة. تواصل معنا لمناقشة الأهداف.'
              : 'Our bespoke VIP transformation packages combine deep bodily analysis, direct 24/7 check-ins with your assigned head coach, and absolute physical accountability.'}
          </p>
          <div className="pt-2">
            <a 
              href="https://wa.me/201006216301?text=Ahlan!%20Tell%20me%20more%20about%20your%20Elite%20VIP%20coaching%2520packages%20at%20Elite%2520Gym"
              target="_blank" 
              className="inline-flex bg-gym-premium text-gym-dark font-display font-bold uppercase tracking-wider text-xs px-8 py-3.5 rounded-xl hover:bg-white hover:scale-[1.03] transition-all duration-300"
            >
              {language === 'ar' ? 'تفاصيل باقات الـ VIP' : 'Explore VIP Packages'}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
