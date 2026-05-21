import React, { useState } from "react";
import { useGym } from "../GymContext";
import { Member } from "../types";
import { ClipboardList, Award, Calendar, Weight, Goal, Check, Plus, Trash, QrCode } from "lucide-react";

export const DashboardView: React.FC = () => {
  const { language, currentUser, members, updateMember, logAttendance } = useGym();
  
  // Local states for inputs inside the account
  const [newWeight, setNewWeight] = useState("");
  const [newBodyFat, setNewFat] = useState("");
  const [newMuscle, setNewMuscle] = useState("");
  const [newGoal, setNewGoal] = useState("");
  const [workoutTitle, setWorkoutTitle] = useState("");
  const [workoutDuration, setWorkoutDuration] = useState("");
  const [workoutNotes, setWorkoutNotes] = useState("");

  if (!currentUser) {
    return (
      <div className="text-center py-24 bg-gym-dark min-h-screen text-white flex flex-col justify-center items-center px-4">
        <div className="bg-gym-card border border-white/5 rounded-xl p-8 max-w-sm space-y-4">
          <ShieldAlert className="w-12 h-12 text-gym-accent mx-auto animate-bounce" />
          <h3 className="text-2xl font-display font-black uppercase">{language === 'ar' ? 'سجل دخول أولاً يا بطل' : 'AUTHENTICATION REQUIRED'}</h3>
          <p className="text-xs text-gray-400 font-sans">
            {language === 'ar' 
              ? 'الرجاء الدخول والتسجيل عبر نظام بورتال الأعضاء لتحديث جدولك، مراجعة اشتراكك، وتتبع أوزانك يومياً.' 
              : 'Sign in to access your personal trainer notes, track weekly progress, and simulate NFC check-ins.'}
          </p>
        </div>
      </div>
    );
  }

  // Handle weight progression append
  const handleAddWeightLog = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(newWeight);
    const f = parseFloat(newBodyFat);
    const m = parseFloat(newMuscle);
    if (isNaN(w)) return;

    const today = new Date().toISOString().split("T")[0];
    const updatedHistory = [
      ...currentUser.weightHistory,
      { date: today, weight: w, bodyFat: isNaN(f) ? 0 : f, muscleMass: isNaN(m) ? 0 : m }
    ];

    updateMember(currentUser.id, { weightHistory: updatedHistory });
    setNewWeight("");
    setNewFat("");
    setNewMuscle("");
  };

  // Handle goal append
  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    const updatedGoals = [...currentUser.goals, newGoal.trim()];
    updateMember(currentUser.id, { goals: updatedGoals });
    setNewGoal("");
  };

  const handleDeleteGoal = (index: number) => {
    const updatedGoals = currentUser.goals.filter((_, idx) => idx !== index);
    updateMember(currentUser.id, { goals: updatedGoals });
  };

  // Handle workout logger
  const handleAddWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workoutTitle.trim()) return;
    const dur = parseInt(workoutDuration) || 45;

    const today = new Date().toISOString().split("T")[0];
    const newW = {
      id: "w_" + Date.now(),
      date: today,
      title: workoutTitle.trim(),
      duration: dur,
      notes: workoutNotes.trim()
    };

    const updatedWorkouts = [newW, ...currentUser.loggedWorkouts];
    updateMember(currentUser.id, { loggedWorkouts: updatedWorkouts });
    setWorkoutTitle("");
    setWorkoutDuration("");
    setWorkoutNotes("");
  };

  // Calculate statistics for custom SVG chart
  const history = currentUser.weightHistory || [];
  const maxWeightIdx = history.length > 0 ? history.length - 1 : 0;

  // Simulate NFC Attendance Check-in
  const handleSimulateCheckin = () => {
    logAttendance(currentUser.id);
  };

  return (
    <div className="w-full bg-gym-dark min-h-screen py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Welcome row and metadata */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/5 pb-8 gap-6">
          <div className="space-y-2">
            <span className="bg-gym-accent/15 text-gym-accent text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-xl">
              {language === 'ar' ? 'بوابة البطل المشترك' : 'ACTIVE MEMBER PROFILE'}
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-black uppercase text-glow">
              {language === 'ar' ? `أهلاً بيك يا وحش: ${currentUser.nameAr}` : `WELCOME YA BATAL, ${currentUser.name}`}
            </h1>
            <p className="text-xs text-gray-400 font-sans">
              {language === 'ar' ? 'تتبع حضورك اليومي، أثقل أوزانك، نظام التمرين وأهدافك المستقبلية.' : 'Your administrative interface to log attendance, log workouts, and audit body-fat metrics.'}
            </p>
          </div>

          {/* Quick Simulated NFC scan button */}
          <button 
            onClick={handleSimulateCheckin}
            className="self-start flex items-center space-x-2 rtl:space-x-reverse bg-gym-accent text-white hover:bg-gym-orange hover:scale-[1.03] font-display text-xs font-black uppercase tracking-widest px-6 py-4 rounded-xl shadow-[0_4px_10px_rgba(249,115,22,0.25)] transition-all duration-355 cursor-pointer"
          >
            <QrCode className="w-5 h-5 animate-pulse" />
            <span>{language === 'ar' ? 'أعمل تسجيل حضور بالباركود' : 'VIRTUAL QR CHECK-IN'}</span>
          </button>
        </div>

        {/* Plan status tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Subscription State */}
          <div className="bg-gym-card border border-white/5 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-gray-750">
              <ClipboardList className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                {language === 'ar' ? 'نوع اشتراكك الحالي' : 'Membership Tier'}
              </span>
              <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wider">
                {language === 'ar' ? 'الباقة الربع سنوية - ٣ شهور' : '3-Months Student Pass'}
              </h3>
              <div className="mt-4 flex items-center space-x-2">
                <span className={`w-2.5 h-2.5 rounded-full ${currentUser.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
                <span className="text-xs font-semibold font-mono uppercase">{currentUser.status.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Timing details */}
          <div className="bg-gym-card border border-white/5 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-gray-750">
              <Calendar className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                {language === 'ar' ? 'تواريخ ونهاية الباقة' : 'Validity Duration'}
              </span>
              <h3 className="text-xs font-semibold font-mono text-gray-300">
                {language === 'ar' ? `البداية: ${currentUser.startDate}` : `Start: ${currentUser.startDate}`}
              </h3>
              <h3 className="text-lg font-mono font-bold text-gym-premium mt-1">
                {language === 'ar' ? `تاريخ الانتهاء: ${currentUser.endDate}` : `Expires on: ${currentUser.endDate}`}
              </h3>
            </div>
          </div>

          {/* Attendance metric logs summary */}
          <div className="bg-gym-card border border-white/5 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-gray-750">
              <Award className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-mono">
                {language === 'ar' ? 'عدد أيام تمرينك المسجلة' : 'Recorded Workouts Logged'}
              </span>
              <h3 className="text-4xl font-display font-black text-gym-accent">
                {currentUser.attendanceLogs.length} {language === 'ar' ? 'أيام تمرين' : 'Workout Sessions'}
              </h3>
              <p className="text-[10px] text-gray-400 font-sans">
                {language === 'ar' ? 'سجل حضور بالباركود دايماً عند دخولك البوابة للتتبع.' : 'NFC logging enables active physical diagnostic audits.'}
              </p>
            </div>
          </div>

        </div>

        {/* Central interactive grid: progressive body weight trackers & goal planners */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Goal planner column */}
          <div className="bg-gym-card border border-white/5 rounded-xl p-6 space-y-6">
            <div className="flex items-center space-x-2 rtl:space-x-reverse border-b border-white/5 pb-3">
              <Goal className="w-5 h-5 text-gym-premium" />
              <h4 className="text-lg font-display uppercase font-bold text-white">
                {language === 'ar' ? 'أهدافي التدريبية' : 'MY FITNESS OBJECTIVES'}
              </h4>
            </div>

            {/* List goals */}
            <div className="space-y-2">
              {currentUser.goals.map((gStr, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs bg-gym-dark/60 border border-white/5 p-3 rounded-xl group">
                  <span className="font-sans text-gray-300 flex items-center"><Check className="w-4 h-4 text-gym-accent mr-1.5 shrink-0" /> {gStr}</span>
                  <button 
                    onClick={() => handleDeleteGoal(idx)}
                    className="text-gray-650 hover:text-gym-accent opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded cursor-pointer"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Form to append goals */}
            <form onSubmit={handleAddGoal} className="flex gap-2">
              <input 
                type="text" 
                required
                placeholder={language === 'ar' ? 'مثال: بنش بريس ١٠٠ كجم...' : 'e.g., Squat 140kg...'}
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                className="flex-1 bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-gym-accent text-white hover:bg-gym-orange hover:scale-105 transition-all duration-200 text-xs font-bold px-4 rounded-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Chart progress representation & weight input (Col 2 and 3 span) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gym-card border border-white/5 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4 gap-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Weight className="w-5 h-5 text-gym-accent" />
                  <h4 className="text-lg font-display uppercase font-bold text-white">
                    {language === 'ar' ? 'تتبع التحول وتغيرات الوزن والدهون' : 'BODY DIAGNOSTICS & METRIC TIMELINE'}
                  </h4>
                </div>

                <div className="text-[10px] text-gray-500 font-mono">
                  {language === 'ar' ? `آخر قياس: ${history[maxWeightIdx]?.weight || 0} كجم` : `Last record: ${history[maxWeightIdx]?.weight || 0} kg`}
                </div>
              </div>

              {/* Robust Interactive Custom SVG Line Chart */}
              {history.length > 1 ? (
                <div className="space-y-4">
                  <div className="h-[220px] w-full relative">
                    {/* SVG Chart */}
                    <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Grid Horizontal guide lines */}
                      <line x1="10" y1="50" x2="490" y2="50" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="10" y1="100" x2="490" y2="100" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="10" y1="150" x2="490" y2="150" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="4 4" />

                      {/* SVG path calculations */}
                      {(() => {
                        const weights = history.map(h => h.weight);
                        const minW = Math.min(...weights) - 2;
                        const maxW = Math.max(...weights) + 2;
                        const rangeW = maxW - minW || 1;

                        const points = history.map((h, i) => {
                          const x = 10 + (480 / (history.length - 1)) * i;
                          const y = 170 - ((h.weight - minW) / rangeW) * 140;
                          return { x, y, weight: h.weight, date: h.date };
                        });

                        const pathStr = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                        const fillPathStr = `${pathStr} L ${points[points.length - 1].x} 180 L ${points[0].x} 180 Z`;

                        return (
                          <>
                            {/* Area Gradient fill */}
                            <path d={fillPathStr} fill="url(#chartGlow)" />
                            
                            {/* Stroke path line */}
                            <path d={pathStr} fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

                            {/* Node dots */}
                            {points.map((p, i) => (
                              <g key={i} className="group cursor-pointer">
                                <circle cx={p.x} cy={p.y} r="5" fill="#FFF" stroke="#F97316" strokeWidth="2.5" />
                                <text x={p.x} y={p.y - 12} textAnchor="middle" fill="#C9A84C" fontSize="10" fontWeight="bold" fontFamily="monospace">
                                  {p.weight}kg
                                </text>
                              </g>
                            ))}
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                  
                  {/* Axis timeline indices */}
                  <div className="flex justify-between text-[9px] text-gray-500 font-mono px-2">
                    {history.map((h, i) => (
                      <span key={i}>{h.date}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 bg-gym-dark/20 border border-dashed border-white/5 rounded-xl">
                  <p className="text-xs text-gray-500 font-sans">
                    {language === 'ar' ? 'سجل وزنين مختلفين لتفعيل رسم بياني تفاعلي يوضح نتائج تنحيفك وعضلك.' : 'Register more measurements to trigger analytical progression curves.'}
                  </p>
                </div>
              )}

              {/* Form append metrics */}
              <form onSubmit={handleAddWeightLog} className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5 font-sans">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-black">{language === 'ar' ? 'الوزن بالـ كجم' : 'Weight (kg)'}</label>
                  <input 
                    type="number" 
                    step="0.1"
                    required
                    placeholder="e.g., 85"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none focus:border-gym-accent font-mono"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-black">{language === 'ar' ? 'نسبة الدهون ٪ (اختياري)' : 'Body Fat %'}</label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g., 18"
                    value={newBodyFat}
                    onChange={(e) => setNewFat(e.target.value)}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-black">{language === 'ar' ? 'الكتلة العضلية (اختياري)' : 'Muscle Mass'}</label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder="e.g., 36"
                    value={newMuscle}
                    onChange={(e) => setNewMuscle(e.target.value)}
                    className="w-full bg-gym-dark border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none font-mono"
                  />
                </div>

                <button 
                  type="submit"
                  className="bg-gym-accent hover:bg-gym-orange hover:scale-[1.02] text-white font-display uppercase tracking-widest text-xs font-bold py-2 px-4 rounded-xl self-end h-9 transition-all duration-300 shadow-[0_4px_10px_rgba(249,115,22,0.2)] cursor-pointer"
                >
                  {language === 'ar' ? 'تسجيل القياس' : 'Save Measure'}
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* Dynamic workout journal logs */}
        <div className="bg-gym-card border border-white/5 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4 gap-4">
            <h4 className="text-lg font-display uppercase font-bold text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-gym-orange" />
              <span>{language === 'ar' ? 'سجل يوميات وتفاصيل تمارينك اليومية' : 'ACTIVE EXERCISE JOURNAL & LOGS'}</span>
            </h4>
            <span className="text-[10px] text-gray-500 font-mono uppercase font-bold">
              {language === 'ar' ? 'سجل تقدمك للحفاظ على استمراريتك' : 'Log lifts to check volume'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Form logger */}
            <form onSubmit={handleAddWorkout} className="space-y-4 bg-gym-dark/50 p-4 border border-white/5 rounded-xl h-fit">
              <div className="space-y-1.5">
                <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'عنوان التمرين' : 'Workout Title'}</label>
                <input 
                  type="text" 
                  required
                  placeholder={language === 'ar' ? 'مثال: تمرين بنش وتراي ثقيل' : 'e.g., Heavy Chest Routine'}
                  value={workoutTitle}
                  onChange={(e) => setWorkoutTitle(e.target.value)}
                  className="w-full bg-gym-card border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'المدة الزمنية (بالدقائق)' : 'Duration (minutes)'}</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g., 75"
                  value={workoutDuration}
                  onChange={(e) => setWorkoutDuration(e.target.value)}
                  className="w-full bg-gym-card border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] uppercase font-bold text-gray-400">{language === 'ar' ? 'ملاحظات وتفاصيل التكرارات' : 'Sets & Notes'}</label>
                <textarea 
                  rows={2}
                  placeholder={language === 'ar' ? 'عاش يا بطل، قولي أوزانك كانت كام النهاردة...' : 'e.g., Bench pressed 80kg, felt great...'}
                  value={workoutNotes}
                  onChange={(e) => setWorkoutNotes(e.target.value)}
                  className="w-full bg-gym-card border border-white/5 px-3 py-2 text-xs text-white rounded-xl focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-gym-orange hover:bg-gym-accent hover:scale-[1.02] text-white font-display font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all duration-300 shadow-[0_4px_10px_rgba(249,115,22,0.2)] cursor-pointer"
              >
                {language === 'ar' ? 'حفظ جلسة التمرين' : 'Record Workout'}
              </button>
            </form>

            {/* List workouts recorded */}
            <div className="lg:col-span-2 space-y-4 font-sans">
              {currentUser.loggedWorkouts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentUser.loggedWorkouts.map((wl) => (
                    <div key={wl.id} className="bg-gym-dark/50 border border-white/5 p-4 rounded-xl space-y-2 relative">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono font-bold text-gym-premium">{wl.date}</span>
                        <span className="text-[9px] font-mono font-bold text-gym-accent">{wl.duration} {language === 'ar' ? 'دقيقة' : 'mins'}</span>
                      </div>
                      <h5 className="text-sm font-display font-black text-white uppercase tracking-wider">{wl.title}</h5>
                      <p className="text-[11px] text-gray-450 line-clamp-2">{wl.notes}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-gym-dark/20 border border-dashed border-white/5 rounded-xl">
                  <ClipboardList className="w-8 h-8 text-gray-650 mx-auto mb-2" />
                  <p className="text-xs text-gray-500 font-sans">
                    {language === 'ar' ? 'لم تسجل أي تمارين اليوم. صالة الحديد بانتظارك!' : 'Your physical training log is completely empty. Lift some iron today!'}
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

// Simple inline micro replacement for missing dependencies safeguards
import { ShieldAlert } from "lucide-react";
