import React, { useState, useRef, useEffect } from "react";
import { useGym } from "../GymContext";
import { copy } from "../copy";
import { Send, Sparkles, MessageSquare, Flame, Trash2, HelpCircle, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";

export const AICoachChat: React.FC = () => {
  const { language } = useGym();
  const t = copy[language];

  // Message logs state
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("elite_chat_history");
    const initialText = copy[language].chatIntro;
    return saved ? JSON.parse(saved) : [{
      id: "init",
      sender: "ai" as const,
      text: initialText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }];
  });

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Sync log
  useEffect(() => {
    localStorage.setItem("elite_chat_history", JSON.stringify(messages));
  }, [messages]);

  // Handle auto scrolling
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Preset prompts depending on language
  const presets = language === 'ar' ? [
    { label: "إزاي أعمل ضخامة بـ بروتين مصري رخيص؟", val: "أنا طالب وعايز أعمل ضخامة عضلية بميزانية محدودة وبروتين مصري رخيص متاح في السوق" },
    { label: "أفضل نوع كارديو لتخسيس الكرش؟", val: "إيه هو أفضل نوع كارديو وجدول تمارين لحرق دهون الكرش والبطن بسرعة؟" },
    { label: "كم مرة لعب تنس طاولة بعد التمرين؟", val: "هل لعب تنس الطاولة في منطقة الترفيه بإيليت جيم بياثر على الاستشفاء وبناء العضلات؟" }
  ] : [
    { label: "Cheap local bodybuilding protein options?", val: "What are the best cheap local Egyptian protein sources for building muscle on a budget?" },
    { label: "Ultimate routine to shred belly fat?", val: "Explain the best cardio protocol on your treadmills to burn viscerial abdominal fat" },
    { label: "24/7 access benefits at Elite Gym?", val: "What are the benefits of 24/7 unlimited access at Elite Gym in Cairo?" }
  ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      sender: "user" as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const chatHistoryForAPI = messages.slice(-10).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          history: chatHistoryForAPI,
          language: language
        })
      });

      if (!res.ok) {
        throw new Error("API call returned failure status");
      }

      const data = await res.json();
      
      const aiResponse: ChatMessage = {
        id: "ai_" + Date.now(),
        sender: "ai" as const,
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiResponse]);

    } catch (err) {
      console.error("Chat error:", err);
      // Fallback response inside client if server drops entirely (guarantees uptime)
      const mockAIMsg: ChatMessage = {
        id: "ai_err_" + Date.now(),
        sender: "ai" as const,
        text: language === 'ar' 
          ? "حصل ضغط خفيف على الأوزان في صالة إيليت جيم الرقمية يا بطل! ركز على الجبنة القريش والشوفان وتمرين الحديد بزيادة تدريجية وهتلاقي نتيجة جبارة!" 
          : "Server load is a bit heavy, coach is on the floor! Keep lifting hard, consume your boiled eggs & cottage cheese, and maintain discipline!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, mockAIMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: "init",
      sender: "ai" as const,
      text: copy[language].chatIntro,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  return (
    <div className="w-full bg-white/[0.03] border border-white/5 rounded-xl flex flex-col h-[650px] overflow-hidden backdrop-blur-sm relative">
      
      {/* Dynamic top bar header */}
      <div className="px-6 py-4 bg-white/[0.02] border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-8 h-8 rounded-xl bg-gym-accent/15 border border-gym-accent/30 flex items-center justify-center text-gym-accent">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-display font-medium uppercase text-white tracking-widest leading-none flex items-center gap-1.5">
              <span>{t.chatTitle}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </h4>
            <p className="text-[9px] text-white/40 uppercase font-mono tracking-wider mt-0.5">
              {language === 'ar' ? 'مستشار لياقة وتغذية ذكي ٢٤ ساعة' : 'Active 24/7 metabolic intelligence coach'}
            </p>
          </div>
        </div>

        {/* Clear chat history */}
        <button 
          onClick={clearChat}
          className="text-white/40 hover:text-gym-accent p-1.5 hover:bg-white/5 rounded transition-colors duration-200"
          title="Clear chat history"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Preset prompt helper bubbles */}
      <div className="px-4 py-3 bg-white/[0.01] border-b border-white/5 flex flex-wrap gap-2 overflow-x-auto justify-start items-center">
        <span className="text-[9px] text-white/45 font-bold uppercase tracking-widest flex items-center font-mono"><HelpCircle className="w-3 h-3 mr-1" /> {language === 'ar' ? 'اقتراحات الأبطال:' : 'Hot coaching targets:'}</span>
        {presets.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.val)}
            disabled={loading}
            className="text-[10px] bg-white/5 border border-white/5 text-white/50 hover:text-white hover:border-gym-accent rounded-full px-3 py-1 text-left font-cairo shrink-0 transition-colors duration-200 max-w-full truncate cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Message scroll feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-transparent">
        {messages.map((m) => (
          <div 
            key={m.id} 
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div className={`max-w-[85%] rounded-xl p-4 text-xs font-cairo leading-relaxed ${
              m.sender === 'user' 
                ? 'bg-gym-accent text-white rounded-tr-none' 
                : 'bg-white/5 border border-white/5 text-gray-200 rounded-tl-none'
            }`}>
              
              {/* Dynamic coach avatar marker for AI responses */}
              {m.sender === 'ai' && (
                <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-[9px] font-bold uppercase text-gym-premium tracking-widest mb-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{language === 'ar' ? 'كابتن شريف عثمان الذكي' : 'Coach Sherif AI'}</span>
                </div>
              )}

              {/* Message text block */}
              <div className="whitespace-pre-line text-[11px] md:text-xs">
                {m.text}
              </div>

              {/* Timestamp label */}
              <span className={`block text-[8px] mt-2 text-right ${m.sender === 'user' ? 'text-white/60' : 'text-white/30 font-mono'}`}>
                {m.timestamp}
              </span>

            </div>
          </div>
        ))}

        {/* Typing spinner for loading mode */}
        {loading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2 max-w-sm rounded-tl-none">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-[9px] font-bold text-white/40 tracking-widest uppercase font-mono">
                <RefreshCw className="w-3 h-3 animate-spin text-gym-accent" />
                <span>{language === 'ar' ? 'الوحش بيكتب ردا...' : 'Coach Sherif is thinking...'}</span>
              </div>
              <div className="flex space-x-1 justify-start">
                <span className="w-1.5 h-1.5 rounded-full bg-gym-accent animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-gym-accent animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-gym-accent animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>

      </div>

      {/* Input controls panel */}
      <div className="p-4 bg-white/[0.02] border-t border-white/5">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex gap-2"
        >
          <input 
            type="text"
            required
            disabled={loading}
            placeholder={t.chatPlaceholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 focus:border-gym-accent text-xs rounded-xl px-4 py-3.5 text-white placeholder-white/35 focus:outline-none transition-all duration-250 font-sans"
          />
          <button 
            type="submit"
            disabled={loading || !input.trim()}
            className="w-12 h-12 rounded-xl bg-gym-accent text-white flex items-center justify-center hover:bg-gym-orange hover:scale-[1.05] disabled:bg-white/5 disabled:text-white/20 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(249,115,22,0.3)]"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </form>
      </div>

    </div>
  );
};
