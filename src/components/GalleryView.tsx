import React, { useState } from "react";
import { useGym } from "../GymContext";
import { Filter, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

export const GalleryView: React.FC = () => {
  const { gallery, language } = useGym();
  const [activeFilter, setActiveFilter] = useState<'all' | 'gym' | 'equipment' | 'transformations' | 'events' | 'table-tennis'>('all');
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);

  // Filter gallery items
  const filteredGallery = activeFilter === 'all' 
    ? gallery 
    : gallery.filter(item => item.category === activeFilter);

  // Lightbox navigational controls
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeMediaIndex === null) return;
    setActiveMediaIndex((prevIndex) => {
      if (prevIndex === null) return null;
      const prevIdx = prevIndex - 1;
      return prevIdx < 0 ? filteredGallery.length - 1 : prevIdx;
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeMediaIndex === null) return;
    setActiveMediaIndex((prevIndex) => {
      if (prevIndex === null) return null;
      const nextIdx = prevIndex + 1;
      return nextIdx >= filteredGallery.length ? 0 : nextIdx;
    });
  };

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block bg-gym-accent/10 border border-gym-accent/40 px-4 py-1.5 rounded-xl text-xs font-bold text-gym-accent uppercase tracking-widest">
            {language === 'ar' ? 'صالة كمال الأجسام والتحول' : 'THE ELITE GYM LENS'}
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase">
            {language === 'ar' ? 'صالة العرض الحقيقي' : 'PHOTO & MEDIA GALLERY'}
          </h1>
          <p className="text-gray-400 font-cairo text-sm md:text-base max-w-xl mx-auto">
            {language === 'ar' 
              ? "تفقد شكل الصالة، الأجهزة المستوردة ثقيلة التحمل، فعاليات المشتركين، ومنطقة تنس الطاولة الفخمة."
              : "Witness real raw lifting action, high-grade selectorized machinery, and our elite community recreational arenas."}
          </p>
        </div>

        {/* Filter Toolbar controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12 bg-gym-card border border-white/5 rounded-xl p-3 max-w-3xl mx-auto">
          {[
            { id: 'all', en: 'See All', ar: 'الكل' },
            { id: 'gym', en: 'Gym Floor', ar: 'صالة الحديد' },
            { id: 'equipment', en: 'Machines', ar: 'الأجهزة الرياضية' },
            { id: 'transformations', en: 'Progress Results', ar: 'تحول الأبطال' },
            { id: 'events', en: 'Power Battles', ar: 'فعاليات وتحديات' },
            { id: 'table-tennis', en: 'Table Tennis', ar: 'تنس الطاولة' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveFilter(item.id as any)}
              className={`px-4 py-2 rounded-xl font-cairo text-xs font-bold transition-colors duration-200 cursor-pointer ${
                activeFilter === item.id
                  ? 'bg-gym-accent text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gym-dark/45'
              }`}
            >
              {language === 'ar' ? item.ar : item.en}
            </button>
          ))}
        </div>

        {/* Bento/Masonry Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => (
            <div 
              key={item.id}
              onClick={() => setActiveMediaIndex(idx)}
              className="group relative h-[300px] rounded-xl overflow-hidden border border-white/5 bg-gym-card cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.3)] hover:border-gym-accent/30 transition-all duration-300"
            >
              {/* Image element with hover zoom and lazy-load */}
              <img 
                src={item.url} 
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover grayscale brightness-85 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 transition-all duration-500 pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Grid hovering gradient layer overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gym-dark via-gym-dark/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              {/* Category indicator label */}
              <span className="absolute top-4 left-4 bg-gym-accent/90 text-white text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-xl">
                {item.category.toUpperCase()}
              </span>

              {/* Titles block and visual trigger */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                    {language === 'ar' ? item.titleAr : item.title}
                  </h3>
                  <p className="text-[10px] text-gray-400 font-sans">
                    {language === 'ar' ? 'إيليت جيم عين شمس ٢٤ ساعة' : 'Elite Gym East Cairo'}
                  </p>
                </div>
                
                {/* Maximize icon visual clue */}
                <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white scale-75 group-hover:scale-100 group-hover:bg-gym-accent group-hover:border-gym-accent transition-all duration-200">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Empty state alert if filter is dry */}
        {filteredGallery.length === 0 && (
          <div className="text-center py-20 bg-gym-card rounded-xl border border-white/5 space-y-4">
            <ImageIcon className="w-12 h-12 text-gray-500 mx-auto" />
            <h3 className="text-xl font-display font-medium text-gray-400">
              {language === 'ar' ? 'لا توجد صور متوفرة في هذا القسم حالياً' : 'NO IMAGES IN THIS SECTION YET'}
            </h3>
            <p className="text-xs text-gray-500 font-sans max-w-sm mx-auto">
              {language === 'ar' ? 'يمكن لمدير الصالة رفع صور حقيقية جديدة فوراً من لوحة التحكم.' : 'The administrative staff can safely upload new high resolution photography from the management desk.'}
            </p>
          </div>
        )}

      </div>

      {/* Lightbox Fullscreen modal component */}
      {activeMediaIndex !== null && filteredGallery[activeMediaIndex] && (
        <div 
          onClick={() => setActiveMediaIndex(null)}
          className="fixed inset-0 bg-black/95 z-55 flex flex-col items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
        >
          {/* Top toolbar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <div className="text-[11px] text-gray-400 font-mono">
              {activeMediaIndex + 1} / {filteredGallery.length} — {filteredGallery[activeMediaIndex].category.toUpperCase()}
            </div>
            {/* Close button */}
            <button 
              onClick={() => setActiveMediaIndex(null)}
              className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-gym-accent transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-gym-accent hover:border-gym-accent transition-all duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Core Image container */}
          <div className="max-w-4xl max-h-[80vh] w-full flex flex-col justify-center items-center">
            <img 
              src={filteredGallery[activeMediaIndex].url}
              alt={filteredGallery[activeMediaIndex].title}
              className="max-w-full max-h-[70vh] object-contain rounded border border-gray-900 shadow-2xl transition-all duration-300 pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Image explanation titles */}
            <div className="text-center mt-6 space-y-1">
              <h2 className="text-2xl mt-2 font-display font-black text-white tracking-widest uppercase">
                {language === 'ar' ? filteredGallery[activeMediaIndex].titleAr : filteredGallery[activeMediaIndex].title}
              </h2>
              <p className="text-xs font-sans text-gym-accent uppercase tracking-widest">
                {language === 'ar' ? 'إيليت جيم لتأسيس القوة وتنسيق قوامك' : 'Elite Gym - Build Raw Egyptian Physique'}
              </p>
            </div>
          </div>

          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="absolute right-4 w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-gym-accent hover:border-gym-accent transition-all duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
