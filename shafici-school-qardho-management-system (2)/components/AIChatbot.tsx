
import React, { useState, useRef, useEffect } from 'react';
import { chatbotResponse } from '../services/geminiService';
import { Trash2, MessageCircle, X, Send, Sparkles, ShieldCheck } from 'lucide-react';
import { Student, SchoolSettings } from '../types';

const STORAGE_KEY = 'shafici_chat_history';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
}

interface AIChatbotProps {
  studentData?: Student;
  isOpen?: boolean;
  onClose?: () => void;
  schoolSettings: SchoolSettings;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ studentData, isOpen: propIsOpen, onClose, schoolSettings }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = propIsOpen !== undefined ? propIsOpen : internalIsOpen;
  
  const [messages, setMessages] = useState<Message[]>(() => {
    const savedHistory = localStorage.getItem(STORAGE_KEY);
    if (savedHistory) {
      try {
        return JSON.parse(savedHistory);
      } catch (e) {
        console.error('Failed to parse chat history', e);
      }
    }
    return [
      { id: 'msg-init', role: 'bot', text: `Jimco wanaagsan! Anigu waxaan ahay Kaaliyaha ${schoolSettings.name} (AI Assistance). Sideen kuu caawin karaa maanta?` }
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    if (onClose && isOpen) {
      onClose();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsgText = input;
    setInput('');
    
    const userMessage: Message = { id: `msg-${Date.now()}-user`, role: 'user', text: userMsgText };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsTyping(true);

    const history = newMessages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const studentContext = studentData 
      ? `Name: ${studentData.name}, ID: ${studentData.studentId}, Grade: ${studentData.grade}, Attendance: ${studentData.attendance}%, Fees Status: ${studentData.feesStatus}` 
      : undefined;

    try {
      const response = await chatbotResponse(userMsgText, history, studentContext);
      setIsTyping(false);
      const botMessage: Message = { id: `msg-${Date.now()}-bot`, role: 'bot', text: response };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setIsTyping(false);
      const errorMessage: Message = { id: `msg-${Date.now()}-error`, role: 'bot', text: `Waan ka xumahay, cilad baa dhacday. Fadlan mar kale isku day. Midan waa AI Assistance-ka ${schoolSettings.name}.` };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const clearHistory = () => {
    if (window.confirm('Ma hubaal ayaad tahay inaad tirtirto dhamaan wadahadalka?')) {
      const initialMessage: Message = { id: 'msg-init', role: 'bot', text: `Jimco wanaagsan! Anigu waxaan ahay Kaaliyaha ${schoolSettings.name} (AI Assistance). Sideen kuu caawin karaa maanta?` };
      setMessages([initialMessage]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {isOpen ? (
        <div className="bg-white w-96 h-[650px] rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col overflow-hidden animate-scale-in origin-bottom-right">
          <div className="bg-[#0F172A] p-8 pb-12 text-white relative">
            <div className="flex justify-between items-center relative z-10">
              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/20 animate-float">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-base font-black tracking-tight">AI Assistant</p>
                  <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em] flex items-center">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                    Online & Smart
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={clearHistory} 
                  className="hover:bg-white/10 p-3 rounded-2xl transition-all active-scale"
                  title="Clear All History"
                >
                  <Trash2 className="w-4.5 h-4.5 opacity-60 hover:opacity-100" />
                </button>
                <button onClick={toggleOpen} className="hover:bg-white/10 p-3 rounded-2xl transition-all active-scale">
                  <X className="w-6 h-6 opacity-60 hover:opacity-100" />
                </button>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-[64px] -mr-24 -mt-24"></div>
          </div>
          
          <div className="flex-1 bg-white relative -mt-8 rounded-t-[3rem] flex flex-col overflow-hidden">
            <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-8 scroll-smooth no-scrollbar">
              {messages.map((m, idx) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} group relative animate-slide-up stagger-1`}>
                  <div className={`max-w-[85%] px-6 py-5 rounded-[2rem] text-sm leading-relaxed relative transition-all duration-300 ${
                    m.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-xl shadow-indigo-100 hover:shadow-indigo-200' 
                      : 'bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100 hover:bg-slate-100/50'
                  }`}>
                    {m.text}
                    {m.id !== 'msg-init' && (
                      <button 
                        onClick={() => deleteMessage(m.id)}
                        className={`absolute -top-3 ${m.role === 'user' ? '-left-10' : '-right-10'} p-2 bg-white text-slate-400 hover:text-rose-500 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all active-scale border border-slate-50`}
                        title="Delete Message"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-slate-50 px-6 py-5 rounded-[2rem] rounded-tl-none border border-slate-100 flex space-x-1.5 shadow-sm">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-300"></div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 bg-white border-t border-slate-50">
              <div className="flex items-center space-x-3 bg-slate-100/70 p-2.5 rounded-[1.8rem] border border-slate-100 focus-within:bg-white focus-within:shadow-2xl focus-within:shadow-indigo-500/10 focus-within:ring-4 focus-within:ring-indigo-50 focus-within:border-indigo-200 transition-all duration-500">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-transparent border-none px-5 py-3 text-sm font-bold focus:ring-0 outline-none placeholder:text-slate-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={isTyping || !input.trim()}
                  className="bg-indigo-600 text-white p-4 rounded-[1.3rem] hover:bg-indigo-700 transition-all disabled:opacity-30 disabled:grayscale shadow-xl shadow-indigo-200 active-scale group"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
              <div className="mt-5 flex flex-col items-center animate-fade-in">
                <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] opacity-60">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Powered by Shafici School AI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={toggleOpen}
          className="group relative active-scale"
        >
          <div className="absolute -inset-6 bg-indigo-500/20 rounded-full blur-[32px] group-hover:bg-indigo-500/30 transition-all opacity-0 group-hover:opacity-100 duration-500"></div>
          <div className="bg-[#0F172A] text-white p-6 rounded-[2.5rem] shadow-[0_20px_40px_-12px_rgba(79,70,229,0.3)] hover:scale-110 active:scale-95 transition-all duration-500 relative border border-white/10 overflow-hidden">
            <Sparkles className="w-8 h-8 group-hover:rotate-12 group-hover:scale-125 transition-all duration-500" />
            <div className="absolute -right-4 -top-4 w-12 h-12 bg-white/10 rounded-full group-hover:scale-[3] transition-transform duration-1000"></div>
          </div>
          <div className="absolute bottom-full right-0 mb-6 bg-[#0F172A] px-5 py-3 rounded-2xl shadow-2xl border border-white/10 text-[11px] font-black text-white whitespace-nowrap opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
             Hi! Need some help? 👋
             <div className="absolute top-full right-8 w-4 h-4 bg-[#0F172A] rotate-45 -mt-2"></div>
          </div>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
