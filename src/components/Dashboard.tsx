import React, { useState } from 'react';
import { ShieldAlert, Sparkles, AlertTriangle, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any>(null);

  const handleAiSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchResults(null);
    
    setTimeout(() => {
      setIsSearching(false);
      setSearchResults([
        { id: 1, name: '부평코오롱하늘채 107동 407호', type: '34㎡', endDate: '2026-02-26', status: '만기임박' },
        { id: 2, name: '부평코오롱하늘채 107동 101호', type: '59㎡', endDate: '2026-05-28', status: '계약유지' },
      ]);
    }, 1500);
  };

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
      className="space-y-6 md:space-y-8"
    >
      <motion.section variants={itemVariants} className="bg-gradient-to-r from-orange-50 to-red-50 rounded-[32px] p-6 md:p-8 border border-orange-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldAlert size={160} className="text-orange-600" /></div>
        <div className="flex items-center gap-2 mb-6 relative z-10">
          <Sparkles size={24} className="text-orange-500" />
          <h2 className="text-lg md:text-xl font-black text-orange-800 tracking-tight">AI 스마트 리스크 알림 센터</h2>
        </div>
        <div className="space-y-3 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 bg-white/70 p-5 rounded-2xl border border-orange-100 shadow-sm backdrop-blur-sm">
            <AlertTriangle size={24} className="text-red-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-black text-red-700 mb-1">[리스크] 의무임대 만료 임박</p>
              <p className="text-xs md:text-sm text-slate-700 font-medium">부평코오롱하늘채 외 2건의 임대의무기간이 곧 종료됩니다. 매각 절차를 검토하세요.</p>
            </div>
            <button onClick={() => setActiveTab('sales')} className="w-full md:w-auto px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-black hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap">
              양도 관리로 이동
            </button>
          </div>
        </div>
      </motion.section>

      <motion.section variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[32px] p-6 md:p-8 border border-slate-100 shadow-sm transition-transform">
          <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mb-2 md:mb-4">총 관리 자산</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl md:text-5xl font-black text-slate-800">737</h3>
            <span className="text-sm md:text-lg text-slate-400 font-bold">세대</span>
          </div>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[32px] p-6 md:p-8 border border-slate-100 border-l-8 border-l-green-500 shadow-sm transition-transform">
          <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mb-2 md:mb-4">당월 수납률</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl md:text-5xl font-black text-slate-800">98.2</h3>
            <span className="text-sm md:text-lg text-slate-400 font-bold">%</span>
          </div>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[32px] p-6 md:p-8 border border-slate-100 border-l-8 border-l-purple-500 shadow-sm transition-transform sm:col-span-2 lg:col-span-1">
          <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mb-2 md:mb-4">매각 대기 자산</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl md:text-5xl font-black text-slate-800">15</h3>
            <span className="text-sm md:text-lg text-slate-400 font-bold">세대</span>
          </div>
        </motion.div>
      </motion.section>

      <motion.section variants={itemVariants} className="bg-white rounded-[32px] p-6 md:p-8 shadow-sm border border-slate-100">
        <h2 className="text-lg md:text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
          <Search size={24} className="text-blue-500" /> 데이터 지능형 통합 검색
        </h2>
        <form onSubmit={handleAiSearch} className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 group">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='"내년 상반기 만기되는 부평지역 리스트를 뽑아줘"'
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 md:px-6 py-3 md:py-4 outline-none focus:border-blue-500 focus:bg-white transition-all text-sm md:text-base text-slate-700 font-medium shadow-inner"
            />
          </div>
          <button type="submit" disabled={isSearching || !searchQuery.trim()} className="bg-slate-900 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black shadow-lg shadow-slate-900/20 hover:bg-blue-600 disabled:bg-slate-300 transition-all whitespace-nowrap text-sm md:text-base">
            {isSearching ? 'AI 분석 중...' : '검색하기'}
          </button>
        </form>
        
        <AnimatePresence>
          {searchResults && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 border border-slate-100 rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="bg-slate-50 px-4 md:px-6 py-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm">검색 결과 ({searchResults.length}건)</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left whitespace-nowrap min-w-[600px]">
                  <thead className="bg-white text-slate-400 uppercase text-[10px] font-black border-b border-slate-100">
                    <tr>
                      <th className="px-4 md:px-6 py-4">자산명</th>
                      <th className="px-4 md:px-6 py-4">면적</th>
                      <th className="px-4 md:px-6 py-4">만기 예정일</th>
                      <th className="px-4 md:px-6 py-4 text-center">상태</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {searchResults.map((row: any) => (
                      <tr key={row.id} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                        <td className="px-4 md:px-6 py-4 font-black text-slate-800 group-hover:text-blue-600 transition-colors">{row.name}</td>
                        <td className="px-4 md:px-6 py-4 font-medium text-slate-500">{row.type}</td>
                        <td className="px-4 md:px-6 py-4 font-mono text-slate-600">{row.endDate}</td>
                        <td className="px-4 md:px-6 py-4 text-center">
                          <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black ${row.status === '만기임박' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </motion.div>
  );
}
