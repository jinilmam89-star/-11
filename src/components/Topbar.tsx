import React from 'react';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const menuNames: Record<string, string> = {
  dashboard: '대시보드 (Main)',
  assistant: 'AI 스마트 비서',
  imagestudio: 'AI 이미지 스튜디오',
  workflow: '매입/수주 관리',
  contract: '계약/임대 관리',
  payment: '수납/정산 관리',
  cs: '민원/CS 관리',
  sales: '매매/양도 관리',
  admin: '관리자 프로필 설정',
  settings: '환경설정',
};

export default function Topbar({ activeTab, onMenuClick }: { activeTab: string, onMenuClick: () => void }) {
  return (
    <header className="h-24 bg-white/70 backdrop-blur-2xl border-b border-slate-100 flex items-center justify-between px-6 md:px-10 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h1 
              key={activeTab}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xl md:text-2xl font-black text-slate-900 tracking-tight"
            >
              {menuNames[activeTab] || 'Smart-RAMS'}
            </motion.h1>
          </AnimatePresence>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 underline decoration-blue-500 decoration-2 underline-offset-4 tracking-tighter hidden sm:block">Real-Estate Asset Management Insight</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-1 bg-green-50 px-3 py-1.5 rounded-xl border border-green-100 mr-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-black text-green-600 uppercase">Live DB Connected</span>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-900 text-white px-4 py-2.5 md:px-6 md:py-3 rounded-2xl font-black text-xs hover:bg-blue-600 shadow-xl transition-colors uppercase tracking-tighter whitespace-nowrap"
        >
          Download
        </motion.button>
      </div>
    </header>
  );
}
