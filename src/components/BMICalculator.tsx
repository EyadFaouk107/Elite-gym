import React, { useState } from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { Calculator, Flame, Dumbbell, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";

export const BMICalculator: React.FC = () => {
  const { language, setActiveTab } = useGym();
  const t = copy[language];

  // Inputs
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(75);
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [bmiCategory, setBmiCategory] = useState<string>("");
  const [bmiRecommendation, setBmiRecommendation] = useState<string>("");

  const handleCalculate = () => {
    if (height <= 0 || weight <= 0) return;
    const heightInMeters = height / 100;
    const bmiVal = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
    setBmiResult(bmiVal);

    // Categories
    if (bmiVal < 18.5) {
      setBmiCategory(t.bmiStatusUnderweight);
      setBmiRecommendation(t.bmiFeedbackUnderweight);
    } else if (bmiVal >= 18.5 && bmiVal < 25) {
      setBmiCategory(t.bmiStatusNormal);
      setBmiRecommendation(t.bmiFeedbackNormal);
    } else if (bmiVal >= 25 && bmiVal < 30) {
      setBmiCategory(t.bmiStatusOverweight);
      setBmiRecommendation(t.bmiFeedbackOverweight);
    } else {
      setBmiCategory(t.bmiStatusObese);
      setBmiRecommendation(t.bmiFeedbackObese);
    }
  };

  const resetAll = () => {
    setHeight(175);
    setWeight(75);
    setBmiResult(null);
    setBmiCategory("");
    setBmiRecommendation("");
  };

  return (
    <div className="w-full bg-white/[0.03] text-white rounded-xl border border-white/5 p-6 md:p-8 relative overflow-hidden group backdrop-blur-sm">
      
      {/* Decorative orange flash lighting glow */}
      <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gym-accent/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Header section inside widget */}
      <div className="flex items-center space-x-3 rtl:space-x-reverse border-b border-white/5 pb-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gym-accent/10 border border-gym-accent/20 flex items-center justify-center text-gym-accent shrink-0">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-display font-medium text-white uppercase tracking-wider">
            {t.bmiTitle}
          </h3>
          <p className="text-[10px] font-mono text-white/40 uppercase">
            {t.bmiSubtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Left column: input widgets and selectors */}
        <div className="space-y-6">
          
          {/* Height slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-white/50 font-bold uppercase tracking-wider">
              <span>{t.bmiLabelHeight}</span>
              <span className="font-mono text-sm text-gym-accent font-extrabold">{height} cm</span>
            </div>
            <input 
              type="range" 
              min="120" 
              max="220"
              value={height}
              onChange={(e) => {
                setHeight(parseInt(e.target.value));
                if (bmiResult !== null) setBmiResult(null); // Clear previous result on change to encourage re-calculating
              }}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-gym-accent"
            />
          </div>

          {/* Weight slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-white/50 font-bold uppercase tracking-wider">
              <span>{t.bmiLabelWeight}</span>
              <span className="font-mono text-sm text-gym-premium font-extrabold">{weight} kg</span>
            </div>
            <input 
              type="range" 
              min="40" 
              max="160"
              value={weight}
              onChange={(e) => {
                setWeight(parseInt(e.target.value));
                if (bmiResult !== null) setBmiResult(null); // Clear previous result on change to encourage re-calculating
              }}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-gym-accent"
            />
          </div>

          <div className="flex gap-4 pt-2">
            <button 
              onClick={handleCalculate}
              className="flex-1 bg-gym-accent hover:bg-gym-orange hover:scale-[1.03] text-white font-display uppercase tracking-widest text-xs font-bold py-3.5 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.3)] cursor-pointer"
            >
              <span>{t.bmiBtnCalculate}</span>
            </button>
            
            {bmiResult !== null && (
              <button 
                onClick={resetAll}
                className="px-4 py-3 bg-white/5 border border-white/10 text-white/60 hover:text-white rounded-xl transition-colors duration-200 cursor-pointer"
                title="Reset calculator"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Right column: computed results and dynamic athletic coaching */}
        <div className="flex flex-col justify-center h-full">
          {bmiResult === null ? (
            <div className="text-center py-8 border border-dashed border-white/10 bg-white/[0.01] rounded-xl space-y-3">
              <Flame className="w-8 h-8 text-white/20 mx-auto" />
              <p className="font-sans text-xs text-white/40 max-w-xs mx-auto leading-relaxed">
                {language === 'ar' ? 'أدخل طولك ووزنك الفعلي واضغط على زر التحليل لمعرفة مؤشر كتلة جسمك والبرنامج الملائم فوراً.' : 'Slide the bars to adjust metrics and click Analyze to activate real-time coaching suggestions.'}
              </p>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl space-y-5 animate-fade-in relative">
              <div className="absolute top-4 right-4 bg-gym-accent/10 border border-gym-accent/30 text-gym-accent text-[9px] font-black uppercase px-2 py-0.5 rounded-xl">
                PRO ACTIVE FEEDBACK
              </div>

              {/* BMI score and visual status */}
              <div className="flex items-center space-x-4 rtl:space-x-reverse border-b border-white/5 pb-4">
                <div className="text-5xl font-mono font-black text-gym-accent">
                  {bmiResult}
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
                    {language === 'ar' ? 'مؤشر كتلة الجسم' : 'BMI Index'}
                  </div>
                  <div className="text-lg font-cairo font-extrabold text-white">
                    {bmiCategory}
                  </div>
                </div>
              </div>

              {/* Graphical Health Progress Index Bar */}
              <div className="space-y-1 font-mono">
                <div className="flex justify-between text-[9px] text-white/30 font-bold uppercase">
                  <span>18.5</span>
                  <span>25.0</span>
                  <span>30.0</span>
                </div>
                {/* Simulated health status cursor marker */}
                <div className="relative w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  {/* Underweight fill */}
                  <div className="absolute top-0 left-0 w-[30%] h-full bg-blue-500/10"></div>
                  {/* Normal fill */}
                  <div className="absolute top-0 left-[30%] w-[30%] h-full bg-emerald-500/10"></div>
                  {/* Overweight fill */}
                  <div className="absolute top-0 left-[60%] w-[15%] h-full bg-orange-500/10"></div>
                  {/* Obese fill */}
                  <div className="absolute top-0 left-[75%] w-[25%] h-full bg-red-500/10"></div>

                  {/* Marker representation indicator */}
                  <div 
                    className="absolute top-0 w-2.5 h-full bg-gym-accent border border-white/20 rounded-full shadow transition-all duration-500"
                    style={{ 
                      left: `${Math.min(Math.max(((bmiResult - 15) / 25) * 100, 5), 95)}%` 
                    }}
                  ></div>
                </div>
              </div>

              {/* Dynamic recommendation */}
              <div className="text-xs text-white/80 font-sans leading-relaxed flex items-start space-x-2.5 rtl:space-x-reverse bg-white/[0.02] p-3.5 border border-white/5 rounded-xl">
                <Sparkles className="w-4 h-4 text-gym-premium shrink-0 animate-pulse mt-0.5" />
                <p>{bmiRecommendation}</p>
              </div>

              {/* Programs linking button */}
              <div className="pt-2 text-right rtl:text-left">
                <button 
                  onClick={() => setActiveTab('programs')}
                  className="inline-flex items-center text-xs font-display font-medium uppercase text-gym-accent hover:text-white transition-colors duration-200 gap-1"
                >
                  <span>{language === 'ar' ? 'عرض البرامج والتمارين الملائمة' : 'Examine Tailored Programs'}</span>
                  <span>→</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
