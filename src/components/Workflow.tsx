import React, { useState } from 'react';
import { Calculator, FilePlus, Download, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Workflow() {
  const [purchaseSite, setPurchaseSite] = useState('부평코오롱하늘채');
  const [isAnalyzingPurchase, setIsAnalyzingPurchase] = useState(false);
  const [purchaseResult, setPurchaseResult] = useState<any>(null);

  const handleAnalyzePurchase = () => {
    if(!purchaseSite) return;
    setIsAnalyzingPurchase(true);
    setPurchaseResult(null);
    setTimeout(() => {
      setPurchaseResult({ avg: '8억 5,000만 원', target: '7억 8,000만 원', yield: '5.2%' });
      setIsAnalyzingPurchase(false);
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
      className="space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.section variants={itemVariants} className="bg-white p-6 md:p-8 rounded-[32px] shadow-sm border border-slate-100">
          <h3 className="text-lg md:text-xl font-black flex items-center gap-3 mb-6">
            <Calculator size={24} className="text-blue-500" /> AI 인수가 분석 (국토부 연동)
          </h3>
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">타겟 현장명</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input type="text" value={purchaseSite} onChange={(e)=>setPurchaseSite(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 font-medium text-slate-700 text-sm md:text-base" />
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAnalyzePurchase} 
                  disabled={isAnalyzingPurchase} 
                  className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-slate-800 disabled:opacity-50 transition-colors text-sm md:text-base whitespace-nowrap"
                >
                  {isAnalyzingPurchase ? '분석 중...' : '데이터 연동'}
                </motion.button>
              </div>
            </div>
            
            <AnimatePresence mode="wait">
              {purchaseResult ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-blue-50 p-5 md:p-6 rounded-2xl border border-blue-100/50"
                >
                  <p className="text-xs md:text-sm font-bold text-blue-800 mb-3 flex items-center gap-2"><Sparkles size={16}/> 분석 결과 (최근 3년 데이터 기준)</p>
                  <div className="space-y-2 text-xs md:text-sm text-slate-700">
                    <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm"><span>주변 84㎡ 실거래가</span><span className="font-black">{purchaseResult.avg}</span></div>
                    <div className="flex justify-between items-center bg-blue-600 text-white p-3 rounded-xl shadow-md"><span>추천 적정 매입가</span><span className="font-black text-base md:text-lg">{purchaseResult.target}</span></div>
                    <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm"><span>예상 임대 수익률</span><span className="font-black text-green-600">{purchaseResult.yield} (매우 양호)</span></div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-32 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center text-xs md:text-sm font-bold text-slate-400 text-center px-4"
                >
                  현장명을 입력하고 연동 버튼을 클릭하세요.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="bg-white p-6 md:p-8 rounded-[32px] shadow-sm border border-slate-100">
          <h3 className="text-lg md:text-xl font-black flex items-center gap-3 mb-6">
            <FilePlus size={24} className="text-green-500" /> 수주 및 임대사업자 서류 자동화
          </h3>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">수신처</label>
                <input type="text" defaultValue="관할 시·군·구청" className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 outline-none text-sm font-medium" />
              </div>
              <div className="flex-1">
                <label className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">발송처</label>
                <input type="text" defaultValue="당사 임대사업팀" className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 outline-none text-sm font-medium" />
              </div>
            </div>
            <div className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-200 space-y-3">
              <p className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest mb-3">자동 생성 대상 서식</p>
              {['임대사업자 등록 신청서', '위임장 (수임인 자동기입)', '포괄양수도 입찰 공고문'].map((doc, i) => (
                <label key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm cursor-pointer border border-slate-100 hover:border-green-400 transition-colors">
                  <input type="checkbox" defaultChecked className="w-4 h-4 md:w-5 md:h-5 text-green-600 rounded-md focus:ring-green-500" />
                  <span className="text-xs md:text-sm text-slate-800 font-bold">{doc}</span>
                </label>
              ))}
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-green-600 text-white py-3 md:py-4 rounded-2xl font-black hover:bg-green-700 flex justify-center items-center gap-2 transition-colors shadow-lg shadow-green-600/30 text-sm md:text-base"
            >
              <Download size={20} /> 일괄 작성 및 다운로드
            </motion.button>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
