import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: (import.meta as any).env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '' });

export default function Assistant() {
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', content: `안녕하세요! 이너시티 Smart-RAMS AI 비서입니다. 챗GPT보다 뛰어난 실무 능력을 보여드릴 준비가 되어 있습니다! 💪\n\n어떤 업무를 도와드릴까요?\n\n💡 **이런 것들을 물어보세요:**\n- "아랫집에 누수가 발생했다는 민원이 들어왔어. 임차인과 시공사에게 보낼 안내문 초안 좀 써줘."\n- "임대료 3개월 연체된 세대에 보낼 내용증명 작성해줘."\n- "다가오는 포괄양수도 입찰에 사용할 매각 공고문 만들어줘."` }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent, text: string | null = null) => {
    if (e) e.preventDefault();
    const msg = text || chatInput;
    if (!msg.trim()) return;

    const newUserMsg = { role: 'user', content: msg };
    setChatMessages(prev => [...prev, newUserMsg]);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: msg,
        config: {
          systemInstruction: "당신은 부동산 자산 관리(Property Management) 전문가이자 이너시티 Smart-RAMS의 AI 비서입니다. 사용자의 질문에 전문적이고 실무적인 답변을 제공하세요. 문서 초안 작성 시 실제 사용 가능한 수준으로 작성해주세요.",
        }
      });
      
      const reply = response.text || "죄송합니다. 답변을 생성하지 못했습니다.";
      setChatMessages(prev => [...prev, { role: 'ai', content: reply }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setChatMessages(prev => [...prev, { role: 'ai', content: "오류가 발생했습니다. API 키 설정이나 네트워크 연결을 확인해주세요." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-[calc(100vh-10rem)] bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden"
    >
      <div className="bg-slate-900 p-4 md:p-6 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40 shrink-0">
            <Bot className="w-6 h-6 md:w-7 md:h-7" />
          </div>
          <div>
            <h2 className="text-base md:text-lg font-black">Smart-RAMS AI 비서</h2>
            <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase">AI Asset Support Agent</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 bg-slate-50/50">
        <AnimatePresence initial={false}>
          {chatMessages.map((m, idx) => (
            <motion.div 
              key={`chat-${idx}`}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`flex gap-3 md:gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${m.role === 'user' ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
                {m.role === 'user' ? <User className="w-5 h-5 md:w-6 md:h-6 text-white" /> : <Bot className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />}
              </div>
              <div className={`markdown-body max-w-[85%] md:max-w-[80%] rounded-2xl md:rounded-3xl p-4 md:p-5 shadow-sm leading-relaxed text-sm ${m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none font-medium' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}`}>
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex gap-3 md:gap-4"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl md:rounded-3xl rounded-tl-none px-4 md:px-5 py-3 md:py-4 flex gap-1.5 items-center shadow-sm">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.15s'}}></span>
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 md:p-6 bg-white border-t border-slate-100 shrink-0">
        <div className="flex gap-2 mb-3 md:mb-4 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          {['📝 아랫집 누수 관련 임차인 안내문 써줘', '📑 월세 3개월 연체 내용증명 작성해줘', '🏢 포괄양수도 매각 공고문 초안 필요해'].map(prompt => (
            <button key={`prompt-${prompt}`} onClick={() => handleSendMessage(undefined, prompt)} className="px-3 md:px-4 py-1.5 md:py-2 bg-slate-50 text-slate-600 font-bold text-[10px] md:text-xs rounded-full border border-slate-200 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap shadow-sm shrink-0">
              {prompt}
            </button>
          ))}
        </div>
        <form onSubmit={handleSendMessage} className="relative">
          <input 
            type="text" 
            value={chatInput} 
            onChange={e => setChatInput(e.target.value)} 
            placeholder="어려운 민원이나 서류 작성을 요청해보세요..." 
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 pr-14 md:pr-16 outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner text-sm md:text-base" 
          />
          <button type="submit" disabled={!chatInput.trim() || isTyping} className="absolute right-2 md:right-3 top-2 md:top-3 bottom-2 md:bottom-3 aspect-square bg-blue-600 text-white rounded-lg md:rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50">
            <Send className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
