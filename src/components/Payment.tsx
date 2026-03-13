import React from 'react';
import { CreditCard, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import { motion } from 'motion/react';

const mockPayments = [
  { id: 'p1', room: '부평코오롱하늘채 107동 407호', name: '김나연', period: '2개월 연속', amount: 1000000, action: '내용증명 발송' },
  { id: 'p2', room: '부평코오롱하늘채 107동 101호', name: '박현지', period: '1개월', amount: 500000, action: '안내문 발송' },
];

export default function Payment() {
  const formatCurrency = (amount: number) => `${(amount / 10000).toLocaleString()}만 원`;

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="bg-slate-900 text-white p-6 md:p-8 rounded-[32px] shadow-xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10"><CreditCard size={120} className="md:w-[160px] md:h-[160px]" /></div>
          <p className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2">당월 청구 예정 총액</p>
          <h3 className="text-3xl md:text-4xl font-black tracking-tight">259,000,000 원</h3>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-white border border-slate-100 p-6 md:p-8 rounded-[32px] shadow-sm relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-16 h-16 md:w-24 md:h-24 bg-green-50 rounded-tl-full"></div>
          <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">수납 완료 (자동 매칭) <CheckCircle size={14} className="md:w-4 md:h-4 text-green-500" /></p>
          <h3 className="text-3xl md:text-4xl font-black text-green-600 tracking-tight">246,500,000 원</h3>
          <p className="text-[10px] md:text-xs font-bold text-slate-400 mt-2">수납률 95.1%</p>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-red-50 border border-red-100 p-6 md:p-8 rounded-[32px] shadow-sm hover:shadow-md transition-shadow">
          <p className="text-red-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">미납 세대 ({mockPayments.length}건) <AlertTriangle size={14} className="md:w-4 md:h-4" /></p>
          <div className="flex flex-col items-start gap-4">
            <h3 className="text-3xl md:text-4xl font-black text-red-700 tracking-tight">{formatCurrency(mockPayments.reduce((a, b) => a + b.amount, 0))}</h3>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-red-600 text-white px-4 py-3 rounded-xl text-xs md:text-sm font-black shadow-lg shadow-red-600/30 hover:bg-red-700 transition-colors"
            >
              일괄 독촉톡 발송
            </motion.button>
          </div>
        </motion.div>
      </div>
      
      <motion.div variants={itemVariants} className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-black text-slate-800 text-sm md:text-base">장기/단기 미납 세대 상세</h3>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-[10px] md:text-xs font-black flex items-center gap-2 text-slate-500 hover:text-slate-800 bg-white border border-slate-200 px-3 py-2 md:px-4 md:py-2 rounded-xl shadow-sm transition-colors"
          >
            <Download size={14} /> 엑셀 다운로드
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap min-w-[700px]">
            <thead className="bg-white text-slate-400 uppercase text-[10px] font-black border-b border-slate-100">
              <tr>
                <th className="px-6 md:px-8 py-4 md:py-5">현장 및 호실</th>
                <th className="px-4 md:px-6 py-4 md:py-5">임차인</th>
                <th className="px-4 md:px-6 py-4 md:py-5">미납 기간</th>
                <th className="px-4 md:px-6 py-4 md:py-5">미납 금액</th>
                <th className="px-6 md:px-8 py-4 md:py-5 text-center">조치 관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockPayments.map((p) => (
                <tr key={p.id} className={`${p.period.includes('2개월') ? 'bg-red-50/30 hover:bg-red-50/60' : 'hover:bg-slate-50'} transition-colors`}>
                  <td className="px-6 md:px-8 py-4 md:py-5 font-black text-slate-800">{p.room}</td>
                  <td className="px-4 md:px-6 py-4 md:py-5 font-bold text-slate-700">{p.name}</td>
                  <td className={`px-4 md:px-6 py-4 md:py-5 font-black flex items-center gap-1 ${p.period.includes('2개월') ? 'text-red-600' : 'text-orange-500'}`}>
                    {p.period.includes('2개월') && <AlertTriangle size={14}/>} {p.period}
                  </td>
                  <td className="px-4 md:px-6 py-4 md:py-5 font-black text-slate-800">{formatCurrency(p.amount)}</td>
                  <td className="px-6 md:px-8 py-4 md:py-5 text-center">
                    <button className="text-blue-600 border border-blue-200 hover:bg-blue-50 px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-[10px] md:text-xs font-bold bg-white transition-colors shadow-sm">
                      {p.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
