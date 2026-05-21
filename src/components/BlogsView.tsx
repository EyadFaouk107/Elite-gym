import React, { useState } from "react";
import { useGym } from "../GymContext";
import { Search, Clock, User, ArrowRight, X, Calendar, BookOpen, Flame } from "lucide-react";

export const BlogsView: React.FC = () => {
  const { blogs, language } = useGym();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'nutrition' | 'training' | 'lifestyle' | 'announcements'>('all');
  const [readingBlogId, setReadingBlogId] = useState<string | null>(null);

  // Filter and search
  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    const s = searchTerm.toLowerCase();
    const titleMatch = blog.title.toLowerCase().includes(s) || blog.titleAr.includes(searchTerm);
    const summaryMatch = blog.summary.toLowerCase().includes(s) || blog.summaryAr.includes(searchTerm);
    return matchesCategory && (titleMatch || summaryMatch);
  });

  const activeBlog = blogs.find(b => b.id === readingBlogId);

  // Related articles recommendation logic
  const relatedBlogs = activeBlog 
    ? blogs.filter(b => b.id !== activeBlog.id && b.category === activeBlog.category).slice(0, 2)
    : [];

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block bg-gym-accent/10 border border-gym-accent/40 px-4 py-1.5 rounded-xl text-xs font-bold text-gym-accent uppercase tracking-widest animate-pulse">
            {language === 'ar' ? 'أبحاث ومقالات التغذية والحديد' : 'ELITE GYM COACHES PERSPECTIVE'}
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black uppercase">
            {language === 'ar' ? 'المدونة الرياضية والثقافة البدنية' : 'FITNESS & NUTRITION BLOG'}
          </h1>
          <p className="text-gray-400 font-cairo text-sm md:text-base max-w-xl mx-auto">
            {language === 'ar' 
              ? "مقالات ونظم غذائية علمية مجانية مكتوبة بالبلدي بأيدي كبار مدربي كمال الأجسام والتنشيف في القاهرة."
              : "Scientifically-backed tactical diet breakdowns, compound mechanical guides, and Cairo training updates written for real growth."}
          </p>
        </div>

        {/* Search & Categories Toolbar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center mb-12">
          
          {/* Categories select row */}
          <div className="lg:col-span-2 flex flex-wrap items-center gap-2">
            {[
              { id: 'all', en: 'All Articles', ar: 'كل المقالات' },
              { id: 'training', en: 'Workout Science', ar: 'التدريب والحديد' },
              { id: 'nutrition', en: 'Metabolic & Fat loss', ar: 'التغذية والتخسيس' },
              { id: 'lifestyle', en: 'Recovery & Slang', ar: 'نمط الحياة والاستشفاء' },
              { id: 'announcements', en: 'Cairo Gym News', ar: 'أخبار إيليت جيم' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl font-cairo text-xs font-bold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gym-accent text-white shadow-md'
                    : 'bg-gym-card border border-white/5 text-gray-400 hover:text-white hover:border-gym-accent/30'
                }`}
              >
                {language === 'ar' ? cat.ar : cat.en}
              </button>
            ))}
          </div>

          {/* Search bar column */}
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text"
              placeholder={language === 'ar' ? 'ابحث بالكلمات في المقالات...' : 'Search articles...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gym-card border border-white/5 focus:border-gym-accent rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors duration-200"
            />
          </div>

        </div>

        {/* Blog layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <article 
              key={blog.id} 
              className="bg-gym-card border border-white/5 rounded-xl overflow-hidden hover:border-gym-accent/40 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => setReadingBlogId(blog.id)}
            >
              <div>
                {/* Visual cover design banner */}
                <div className="relative h-[200px] overflow-hidden bg-gym-dark">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-gym-dark/80 text-gym-premium text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-gym-premium/30">
                    {blog.readTime}
                  </span>
                </div>

                {/* Content body descriptors */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    <span>{blog.categoryAr.toUpperCase()}</span>
                    <span>•</span>
                    <span className="font-mono">{blog.date}</span>
                  </div>

                  <h3 className="text-xl font-display font-black text-white uppercase leading-tight tracking-wider group-hover:text-gym-accent transition-colors duration-200">
                    {language === 'ar' ? blog.titleAr : blog.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-cairo leading-relaxed line-clamp-2">
                    {language === 'ar' ? blog.summaryAr : blog.summary}
                  </p>
                </div>
              </div>

              {/* Bottom author and action */}
              <div className="p-6 border-t border-gray-800/80 flex items-center justify-between">
                <span className="flex items-center text-xs text-gray-400 font-cairo">
                  <User className="w-3.5 h-3.5 mr-1.5 text-gym-accent rtl:ml-1.5 rtl:mr-0 shrink-0" />
                  <span>{blog.author}</span>
                </span>
                
                <span className="text-xs font-display font-extrabold uppercase text-gym-accent group-hover:text-white transition-colors duration-200 flex items-center space-x-1 rtl:space-x-reverse">
                  <span>{language === 'ar' ? 'اقرأ المقال كامل' : 'Read Article'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Empty state alert */}
        {filteredBlogs.length === 0 && (
          <div className="text-center py-20 bg-gym-secondary border border-gray-900 rounded-2xl max-w-lg mx-auto space-y-4">
            <BookOpen className="w-12 h-12 text-gray-600 mx-auto" />
            <h3 className="text-xl font-display font-medium text-gray-400">
              {language === 'ar' ? 'لا توجد مقالات تطابق هذا البحث' : 'NO ARTICLES MATCH YOUR SEARCH'}
            </h3>
            <p className="text-xs text-gray-500 font-cairo">
              {language === 'ar' ? 'تأكد من اختيار قسم صحيح أو جرب كلمات بحث أخرى.' : 'Check your categories filter or try formatting alternate terms.'}
            </p>
          </div>
        )}

      </div>

      {/* Pop-up Full Rich reading mode viewer */}
      {readingBlogId && activeBlog && (
        <div className="fixed inset-0 bg-black/90 z-55 overflow-y-auto backdrop-blur-sm p-4 md:p-10 flex justify-center items-start animate-fade-in">
          <div className="bg-gym-secondary border border-gray-800 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative mt-4 md:mt-12">
            
            {/* Image top mask */}
            <div className="relative h-[250px] md:h-[350px]">
              <img 
                src={activeBlog.image} 
                alt={activeBlog.title} 
                className="w-full h-full object-cover filter brightness-50"
                referrerPolicy="no-referrer"
              />
              
              {/* Abs close */}
              <button 
                onClick={() => setReadingBlogId(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-gym-accent transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="bg-gym-accent text-white px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest">
                  {activeBlog.categoryAr.toUpperCase()}
                </span>
                <h2 className="text-2xl md:text-4xl font-display font-black text-white uppercase leading-tight">
                  {language === 'ar' ? activeBlog.titleAr : activeBlog.title}
                </h2>
              </div>
            </div>

            {/* Author and metadata metadata */}
            <div className="px-6 md:px-8 py-4 bg-gym-dark/40 border-b border-gray-800/80 flex flex-wrap items-center justify-between text-xs text-gray-400 gap-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <span className="flex items-center"><User className="w-4 h-4 mr-1 text-gym-accent rtl:ml-1 rtl:mr-0" /> {activeBlog.author}</span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1 text-gym-premium rtl:ml-1 rtl:mr-0" /> {activeBlog.date}</span>
              </div>
              <span className="font-mono text-gym-orange bg-gym-orange/10 px-2 py-0.5 rounded border border-gym-orange/15">{activeBlog.readTime}</span>
            </div>

            {/* Rich reading content */}
            <div className="p-6 md:p-8 space-y-6">
              <p className="text-base md:text-lg font-cairo font-medium text-gray-200 border-l-4 rtl:border-l-0 rtl:border-r-4 border-gym-accent pl-4 pr-4 py-1 bg-gym-dark/20 h-auto">
                {language === 'ar' ? activeBlog.summaryAr : activeBlog.summary}
              </p>

              <div className="text-sm md:text-base text-gray-300 font-cairo leading-relaxed space-y-4">
                {language === 'ar' ? activeBlog.contentAr : activeBlog.content}
              </div>
            </div>

            {/* Related posts inside the reader panel */}
            {relatedBlogs.length > 0 && (
              <div className="p-6 md:p-8 bg-gym-dark/30 border-t border-gray-800/80 space-y-4">
                <h4 className="text-xs text-gym-premium font-extrabold uppercase tracking-widest flex items-center">
                  <Flame className="w-4 h-4 mr-1.5 text-gym-orange" />
                  {language === 'ar' ? 'مقالات ذات صلة بالتخسيس وهدفك البدني:' : 'Recommended Related Science:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedBlogs.map((rel) => (
                    <div 
                      key={rel.id}
                      onClick={() => setReadingBlogId(rel.id)}
                      className="bg-gym-secondary/60 p-4 rounded-lg border border-gray-800/40 hover:border-gym-accent/30 cursor-pointer transition-colors duration-200 flex space-x-3 rtl:space-x-reverse items-center"
                    >
                      <img src={rel.image} alt={rel.title} className="w-12 h-12 rounded object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <h5 className="text-[11px] font-bold font-display text-white line-clamp-1 uppercase">
                          {language === 'ar' ? rel.titleAr : rel.title}
                        </h5>
                        <span className="text-[9px] font-mono text-gray-500">{rel.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Close footer banner */}
            <div className="p-4 bg-gym-dark/50 border-t border-gray-800/80 text-center">
              <button 
                onClick={() => setReadingBlogId(null)}
                className="bg-gym-accent text-white font-display uppercase font-bold text-xs px-6 py-2.5 rounded hover:bg-white hover:text-gym-dark transition-colors duration-200"
              >
                {language === 'ar' ? 'إغلاق ومتابعة القراءة' : 'Close Article'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
