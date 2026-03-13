import React from 'react';
import { TrendingUp, FileText } from 'lucide-react';
import { motion } from 'motion/react';

const mockSalesList = [
  { id: 's1', room: '부평코오롱하늘채 107동 407호', start: '2024.02.04', end: '2026.02.03 (D-48)', status: '매각준비 요망', docGenerated: false },
  { id: 's2', room: '부평코오롱하늘채 107동 101호', start: '2026.05.29', end: '2028.05.28 (D-668)', status: '임대 진행 중', docGenerated: false }
];

export default function Sales() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.section variants={itemVariants} className="bg-gradient-to-r from-purple-800 to-indigo-900 p-6 md:p-10 rounded-[32px] shadow-xl flex flex-col md:flex-row justify-between items-center text-white relative overflow-hidden gap-6">
        <div className="absolute right-[-20px] md:right-10 opacity-10 pointer-events-none"><TrendingUp size={160} className="md:w-[200px] md:h-[200px]" /></div>
        <div className="relative z-10 text-center md:text-left">
          <h3 className="text-xl md:text-3xl font-black mb-2 md:mb-3">임대의무기간 종료 자산 현황</h3>
          <p className="text-purple-200 text-xs md:text-sm font-medium">매매 및 포괄양수도를 위한 행정 서류(양도신고서 등) 자동 작성이 가능한 리스트입니다.</p>
        </div>
        <div className="text-center md:text-right relative z-10 bg-black/20 p-4 md:p-6 rounded-2xl md:rounded-3xl backdrop-blur-md border border-white/10 w-full md:w-auto">
          <p className="text-[10px] md:text-xs text-purple-200 font-black uppercase tracking-widest mb-1">올해 매각 가능 자산</p>
          <p className="text-4xl md:text-5xl font-black text-white tracking-tighter">15<span className="text-lg md:text-2xl font-bold ml-1 opacity-70">세대</span></p>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2 md:gap-3">
          <FileText size={20} className="md:w-6 md:h-6 text-purple-500" />
          <h3 className="font-black text-slate-800 text-base md:text-lg">양도/매매 행정 업무 데스크</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap min-w-[700px]">
            <thead className="bg-white text-slate-400 uppercase text-[10px] font-black border-b border-slate-100">
              <tr>
                <th className="px-6 md:px-8 py-4 md:py-5">현장명 및 호실</th>
                <th className="px-4 md:px-6 py-4 md:py-5">임대 시작일</th>
                <th className="px-4 md:px-6 py-4 md:py-5">의무 종료일 (D-Day)</th>
                <th className="px-4 md:px-6 py-4 md:py-5">현재 상태</th>
                <th className="px-6 md:px-8 py-4 md:py-5 text-center">행정 서식 자동화</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockSalesList.map((sale) => (
                <tr key={sale.id} className={`${sale.status.includes('매각준비') ? 'bg-purple-50/30 hover:bg-purple-50' : 'hover:bg-slate-50'} transition-colors`}>
                  <td className="px-6 md:px-8 py-4 md:py-5 font-black text-slate-800">{sale.room}</td>
                  <td className="px-4 md:px-6 py-4 md:py-5 text-slate-600 font-mono text-[10px] md:text-xs">{sale.start}</td>
                  <td className={`px-4 md:px-6 py-4 md:py-5 text-[10px] md:text-xs ${sale.status.includes('매각준비') ? 'font-black text-purple-700' : 'text-slate-500 font-mono'}`}>{sale.end}</td>
                  <td className="px-4 md:px-6 py-4 md:py-5">
                    <span className={`px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-black ${sale.status.includes('매각준비') ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-slate-100 text-slate-600'}`}>{sale.status}</span>
                  </td>
                  <td className="px-6 md:px-8 py-4 md:py-5 text-center">
                    {sale.status.includes('매각준비') ? (
                      <button className={`text-[10px] md:text-xs font-black px-4 md:px-5 py-2 md:py-3 rounded-xl transition-all w-full ${sale.docGenerated ? 'bg-slate-200 text-slate-500' : 'bg-slate-900 text-white hover:bg-purple-600 shadow-lg shadow-slate-900/20'}`}>
                        {sale.docGenerated ? '생성 완료' : '양도신고서 생성'}
                      </button>
                    ) : (
                      <span className="text-slate-400 text-xs font-bold">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </motion.div>
  );
}
