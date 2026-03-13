import React from 'react';
import { Home, Bot, Building, FileText, CreditCard, MessageSquare, TrendingUp, Database, User, Settings, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const menuItems = [
  { id: 'dashboard', name: '대시보드 (Main)', icon: Home },
  { id: 'assistant', name: 'AI 스마트 비서', icon: Bot },
  { id: 'imagestudio', name: 'AI 이미지 스튜디오', icon: ImageIcon, isNew: true },
  { id: 'workflow', name: '매입/수주 관리', icon: Building },
  { id: 'contract', name: '계약/임대 관리', icon: FileText },
  { id: 'payment', name: '수납/정산 관리', icon: CreditCard },
  { id: 'cs', name: '민원/CS 관리', icon: MessageSquare },
  { id: 'sales', name: '매매/양도 관리', icon: TrendingUp },
  { id: 'settings', name: '환경설정', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, profile, isOpen, setIsOpen }: { activeTab: string, setActiveTab: (tab: string) => void, profile: any, isOpen: boolean, setIsOpen: (isOpen: boolean) => void }) {
  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    },
    closed: {
      x: "-100%",
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30
      }
    }
  };

  const isMobile = window.innerWidth < 1024;

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div 
        variants={isMobile ? sidebarVariants : {}}
        initial={isMobile ? "closed" : false}
        animate={isMobile ? (isOpen ? "open" : "closed") : false}
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-950 text-slate-300 flex flex-col shadow-2xl shrink-0`}
      >
        <div className="h-24 flex items-center justify-between px-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white uppercase tracking-tighter">INNERCITY</span>
              <span className="text-[10px] text-slate-400 font-bold">Smart-RAMS</span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto pt-6 scrollbar-hide">
          <p className="px-4 text-[10px] font-black uppercase text-slate-600 tracking-widest mb-4">Core Modules</p>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button 
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                key={item.id} 
                onClick={() => handleTabClick(item.id)} 
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-colors duration-300 group ${isActive ? 'bg-blue-600 text-white font-bold shadow-xl shadow-blue-600/30' : 'hover:bg-white/5 hover:text-white font-medium text-slate-500'}`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-600 group-hover:text-blue-400 transition-colors'}`} />
                  <span className="text-sm">{item.name}</span>
                </div>
                {item.isNew && <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-black">NEW</span>}
              </motion.button>
            );
          })}
        </nav>
        <div className="p-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabClick('admin')}
            className={`flex items-center gap-4 p-4 rounded-3xl border transition-colors cursor-pointer ${activeTab === 'admin' ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${activeTab === 'admin' ? 'bg-blue-600 border-blue-500' : 'bg-slate-800 border-slate-700'}`}>
              <User className={`w-6 h-6 ${activeTab === 'admin' ? 'text-white' : 'text-slate-400'}`} />
            </div>
            <div className="overflow-hidden text-left flex-1">
              <p className="text-sm font-black text-white truncate">{profile.name}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight truncate">{profile.role}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
