import React, { useState } from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Check, MessageSquare, Compass } from "lucide-react";

export const ContactView: React.FC = () => {
  const { language, addLead } = useGym();
  const t = copy[language];

  // State for form
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    plan: "monthly",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Add lead to simulated DB
    addLead({
      name: formData.name,
      phone: formData.phone,
      planInterest: formData.plan
    });

    setSubmitted(true);
    setFormData({ name: "", phone: "", plan: "monthly", message: "" });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block bg-gym-accent/10 border border-gym-accent/40 px-4 py-1.5 rounded-xl text-xs font-bold text-gym-accent uppercase tracking-widest">
            {language === 'ar' ? 'تواصل مع وحوش إيليت جيم' : '24/7 ATHLETIC DIRECT DISPATCH'}
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase">
            {language === 'ar' ? 'الاتصال والمقر بالتفصيل' : 'CONTACT & GEOGRAPHIC MAPS'}
          </h1>
          <p className="text-gray-400 font-cairo text-sm md:text-base max-w-xl mx-auto">
            {language === 'ar' 
              ? "مقرنا متميز وسهل الوصول إليه في قلب عين شمس. تفقد الخريطة التفاعلية والعلامات الاسترشادية أدناه."
              : "Drop by Cairo's high-energy lifting facility. Use our interactive map and landmark guides for precise directions."}
          </p>
        </div>

        {/* Contact layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left Block: Communication metrics, hours, map */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Landmark cards */}
              <div className="bg-gym-card border border-white/5 rounded-xl p-6 flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-12 h-12 bg-gym-accent/10 border border-gym-accent/30 rounded-xl flex items-center justify-center text-gym-accent shrink-0">
                  <MapPin className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-lg font-display uppercase tracking-wider text-white">
                    {t.landmarkTitle}
                  </h3>
                  <p className="text-xs font-cairo text-gray-400">{t.landmarkDesc}</p>
                  
                  {/* Detailed Cairo Landmark */}
                  <div className="mt-3 inline-flex items-center gap-1.5 bg-gym-accent/10 text-gym-accent font-cairo text-xs font-extrabold px-3 py-1 rounded-xl">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{t.landmarkDetail}</span>
                  </div>
                </div>
              </div>

              {/* Working Hours card */}
              <div className="bg-gym-card border border-white/5 rounded-xl p-6 flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-12 h-12 bg-gym-orange/10 border border-gym-orange/30 rounded-xl flex items-center justify-center text-gym-orange shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-display uppercase tracking-wider text-white">
                    {t.workingHoursTitle}
                  </h3>
                  <p className="text-xs font-mono font-bold text-gym-premium uppercase tracking-widest mt-1">
                    {t.workingHoursValue}
                  </p>
                  <p className="text-[11px] font-sans text-gray-400 mt-1">
                    {language === 'ar' ? 'سواء كان الفجر أو الظهر، أجهزة الكارديو وتنس الطاولة بانتظار طاقتك!' : 'Whenever inspiration spikes, our treadmills and table tennis tables are fully loaded!'}
                  </p>
                </div>
              </div>

              {/* Phone / Whatsapp direct line */}
              <div className="bg-gym-card border border-white/5 rounded-xl p-6 flex items-start space-x-4 rtl:space-x-reverse">
                <div className="w-12 h-12 bg-gym-premium/10 border border-gym-premium/30 rounded-xl flex items-center justify-center text-gym-premium shrink-0">
                  <Phone className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-display uppercase tracking-wider text-white">
                    {language === 'ar' ? 'الخط الساخن ورقم الواتساب الرسمي' : 'Official Hotline & Chat Link'}
                  </h3>
                  <p className="text-base font-mono font-bold text-white mt-1">+20 10 06216301</p>
                  <div className="mt-3">
                    <a 
                      href="https://wa.me/201006216301?text=Ahlan%20Elite%20Gym!%20I%20am%20interested%20in%20visiting%20the%20gym%20for%20a%20free%20trial"
                      target="_blank" 
                      className="inline-flex bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.03] transition-all duration-350 text-white font-display uppercase tracking-widest font-extrabold text-[10px] px-4 py-1.5 rounded-xl cursor-pointer"
                    >
                      {language === 'ar' ? 'دردشة واتساب مباشرة' : 'Direct WhatsApp Chat'}
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Google Maps iFrame embed customized (Cairo Ain Shams area) */}
            <div className="h-[250px] rounded-xl overflow-hidden border border-white/5 shadow-xl bg-gym-card relative mt-4">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3451.980862045237!2d31.3283254!3d30.0898622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA1JzIzLjUiTiAzMcKwMTknNDIuMCJF!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg" 
                className="w-full h-full border-0 grayscale invert opacity-80"
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location - Elite Gym"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Dynamic submission form registering leads in database */}
          <div className="bg-gym-card border border-white/5 p-8 md:p-10 rounded-xl flex flex-col justify-between relative">
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-gym-accent text-white font-display text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              FAST ONBOARDING
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-black tracking-wider uppercase">
                  {language === 'ar' ? 'سجل بياناتك للحصول على يوم تدريب مجاني!' : 'REGISTER TO CLAIM 1-DAY FREE TRIAL!'}
                </h3>
                <p className="text-xs font-cairo text-gray-400">
                  {language === 'ar' 
                    ? "سجل اسمك ورقم تليفونك والمدرب شريف عثمان هيتواصل معاك فوراً على الواتساب ويفعل باقة تمرينك المجاني."
                    : "Fill in your name and phone, and our administrative manager will activate your complimentary 24-hour pass immediately."}
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-600/10 border border-emerald-500/30 rounded-xl p-6 text-center space-y-3 animate-fade-in my-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-display font-bold uppercase text-white tracking-widest">
                    {language === 'ar' ? 'يا بطل! تم تسجيل بياناتك بنجاح' : 'CHAMPION REGISTERED SUCCESSFULLY!'}
                  </h4>
                  <p className="text-xs text-gray-300 font-sans">
                    {language === 'ar' 
                      ? 'كود تفعيل باقة التمرين المجاني جاهز وباب إيليت جيم مفتوح ليك في أي وقت. كابتن شريف عثمان هيكلمك على الواتساب دلوقتي!'
                      : 'Your free pass code has been generated. Captain Sherif will ping your WhatsApp number right away to confirm! Get ready to lift!'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-white/50">
                      {language === 'ar' ? 'اسمك بالكامل (يا بطل)' : 'Hero Full Name'}
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder={language === 'ar' ? 'مثال: أحمد عبد الرحمن' : 'e.g., Captain Ahmed'}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 focus:border-gym-accent px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                      {language === 'ar' ? 'رقم الموبايل / واتساب' : 'Phone / WhatsApp'}
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder={language === 'ar' ? 'مثال: 01006216301' : 'e.g., +20 100 621 6301'}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 focus:border-gym-accent px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none transition-colors duration-200 font-mono"
                    />
                  </div>

                  {/* Plan interest selecting dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                      {language === 'ar' ? 'الباقة أو العرض المهتم به' : 'Desired Membership Tier'}
                    </label>
                    <select 
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 focus:border-gym-accent px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none transition-colors duration-250 cursor-pointer font-sans text-gray-400"
                    >
                      <option value="trial">{language === 'ar' ? 'يوم تمرين تجريبي مجاني' : 'Complimentary 24-Hour Trial'}</option>
                      <option value="monthly">{language === 'ar' ? 'اشتراك شهري عادي' : 'Standard Monthly Access'}</option>
                      <option value="quarterly">{language === 'ar' ? 'اشتراك ٣ شهور (خصم الطلاب)' : '3 Months Pass (Student discount)'}</option>
                      <option value="vip">{language === 'ar' ? 'الباقة الملكية VIP' : 'Platinum Royal VIP'}</option>
                    </select>
                  </div>

                  {/* Message box */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                      {language === 'ar' ? 'رسالة أو هدفك البدني (اختياري)' : 'Fitness Goal / Notes (Optional)'}
                    </label>
                    <textarea 
                      rows={3}
                      placeholder={language === 'ar' ? 'عايز تخس، تبني عضل، تظبط لياقة، قولي وزنك كام...' : 'e.g., Lose 10kg fat or Bench Press 100kg...'}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-gym-dark border border-white/5 focus:border-gym-accent px-4 py-3.5 text-xs text-white rounded-xl focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gym-accent hover:bg-gym-orange hover:scale-[1.02] text-white font-display text-sm tracking-widest uppercase font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(249,115,22,0.35)] cursor-pointer mt-4"
                  >
                    {language === 'ar' ? 'سجل بياناتي الآن يا كباتن' : 'Submit My Registration'}
                  </button>

                </form>
              )}
            </div>

            <div className="pt-6 border-t border-gray-800/80 text-[10px] text-gray-500 flex items-center justify-center space-x-2 rtl:space-x-reverse mt-6">
              <ShieldCheck className="w-4 h-4 text-gym-premium" />
              <span>{language === 'ar' ? 'سرية وأمن معلومات الأبطال مضمونة بالكامل دائمًا' : 'We never sell your phone. Strictly for Elite Gym activation.'}</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
