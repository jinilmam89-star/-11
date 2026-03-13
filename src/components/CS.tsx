import React, { useState } from 'react';
import { Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mockCsList = [
  { id: 'c1', title: '거실 천장 누수 발생', desc: '어제 비가 온 후부터 천장에서 물이 조금씩 떨어집니다. 빠른 확인 부탁드립니다.', location: '부평코오롱하늘채 107동 407호', cat: '누수/방수', time: '2시간 전', status: '미처리', color: 'bg-red-100 text-red-700' },
  { id: 'c2', title: '보일러 에러코드(E01) 점등', desc: '온수가 안나오고 보일러에 빨간 불이 들어옵니다.', location: '부평코오롱하늘채 107동 101호', cat: '설비/기기', time: '5시간 전', status: '업체배정', color: 'bg-orange-100 text-orange-700' },
];

export default function CS() {
  const [csFilter, setCsFilter] = useState('전체 민원');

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
      <div className="flex flex-wrap gap-2 md:gap-3 mb-4">
        {['전체 민원', '🚨 긴급/미처리', '✅ 처리완료'].map((filter, i) => (
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            key={i} 
            onClick={() => setCsFilter(filter)} 
            className={`px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl text-xs md:text-sm font-black shadow-sm transition-colors ${csFilter === filter ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {filter}
          </motion.button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 gap-4 md:gap-6">
        <AnimatePresence mode="popLayout">
          {mockCsList.map((item) => (
            <motion.div 
              layout
              variants={itemVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.95 }}
              key={item.id} 
              className="bg-white p-5 md:p-8 rounded-[24px] md:rounded-[32px] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex-1 w-full">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <span className={`px-2 md:px-3 py-1 rounded-lg text-[10px] md:text-xs font-black tracking-wide ${item.status === '처리완료' ? 'bg-slate-100 text-slate-500' : item.color}`}>{item.cat}</span>
                  <span className="text-[10px] md:text-xs font-bold text-slate-400">{item.time} 접수</span>
                </div>
                <h4 className={`font-black text-lg md:text-xl mb-1 md:mb-2 ${item.status === '처리완료' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{item.title}</h4>
                <p className="text-xs md:text-sm text-slate-500 mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">{item.desc}</p>
                <div className="flex items-center gap-1.5 md:gap-2 text-[10px] md:text-xs font-black text-slate-600 bg-slate-50 w-fit px-2.5 py-1 md:px-3 md:py-1.5 rounded-lg border border-slate-100">
                  <Home size={12} className="md:w-3.5 md:h-3.5 text-blue-500" /> {item.location}
                </div>
              </div>
              <div className="flex flex-row md:flex-col items-center md:items-end gap-2 md:gap-3 w-full md:w-auto md:min-w-[180px] mt-2 md:mt-0">
                <select 
                  value={item.status}
                  onChange={() => {}}
                  className="flex-1 md:w-full bg-slate-50 border border-slate-200 font-bold text-xs md:text-sm rounded-xl px-3 py-2.5 md:px-4 md:py-3 outline-none focus:border-blue-500 cursor-pointer shadow-sm"
                >
                  <option value="미처리">미처리</option>
                  <option value="업체배정">업체배정</option>
                  <option value="처리완료">처리완료</option>
                </select>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 md:w-full text-[10px] md:text-xs text-white bg-slate-900 hover:bg-slate-800 py-2.5 md:py-3 px-3 rounded-xl font-black transition-colors shadow-md whitespace-nowrap"
                >
                  담당자 채팅 연결
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
