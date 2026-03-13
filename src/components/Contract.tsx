import React, { useState, useRef } from 'react';
import { FileSpreadsheet, Database, Clock, ShieldCheck, AlertTriangle, Search, ListFilter, MoreHorizontal, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import { motion, AnimatePresence } from 'motion/react';

const initialContracts = [
  {
    id: "S00XL", siteName: "부평코오롱하늘채", dong: "107", ho: "101", lesseeName: "박현지", lesseePhone: "010-8482-9819", deposit: 158000000, monthlyRent: 0, startDate: "2026-05-29", endDate: "2028-05-28", status: "계약금", guaranteeInsurance: "가입",
  },
  {
    id: "S00WO", siteName: "부평코오롱하늘채", dong: "107", ho: "407", lesseeName: "김나연", lesseePhone: "010-8305-3150", deposit: 172660000, monthlyRent: 0, startDate: "2026-02-27", endDate: "2028-02-26", status: "잔금", guaranteeInsurance: "가입",
  },
  {
    id: "S00W1", siteName: "부평코오롱하늘채", dong: "107", ho: "2207", lesseeName: "김정아", lesseePhone: "010-8653-8890", deposit: 191350000, monthlyRent: 0, startDate: "2026-02-26", endDate: "2028-02-25", status: "잔금", guaranteeInsurance: "가입",
  }
];

export default function Contract() {
  const [searchTerm, setSearchTerm] = useState('');
  const [contracts, setContracts] = useState(initialContracts);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newContract, setNewContract] = useState({
    siteName: '', dong: '', ho: '', lesseeName: '', lesseePhone: '', deposit: 0, monthlyRent: 0, startDate: '', endDate: '', status: '계약금', guaranteeInsurance: '가입'
  });

  const formatCurrency = (amount: number) => {
    return `${(amount / 10000).toLocaleString()}만 원`;
  };

  const handleDownloadTemplate = () => {
    const templateData = [
      {
        "자산명": "부평코오롱하늘채",
        "동": "107",
        "호": "101",
        "임차인명": "홍길동",
        "연락처": "010-1234-5678",
        "보증금": 150000000,
        "월세": 0,
        "계약시작일": "2026-01-01",
        "계약종료일": "2028-01-01",
        "상태": "계약금",
        "보증보험": "가입"
      }
    ];
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "계약정보_템플릿");
    XLSX.writeFile(wb, "계약정보_업로드_템플릿.xlsx");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      
      const newContracts = data.map((row: any, index) => ({
        id: `NEW_${Date.now()}_${index}`,
        siteName: row["자산명"] || "",
        dong: String(row["동"] || ""),
        ho: String(row["호"] || ""),
        lesseeName: row["임차인명"] || "",
        lesseePhone: row["연락처"] || "",
        deposit: Number(row["보증금"]) || 0,
        monthlyRent: Number(row["월세"]) || 0,
        startDate: row["계약시작일"] || "",
        endDate: row["계약종료일"] || "",
        status: row["상태"] || "계약금",
        guaranteeInsurance: row["보증보험"] || "미가입",
      }));

      setContracts(prev => [...newContracts, ...prev]);
    };
    reader.readAsBinaryString(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSaveSingle = () => {
    if (!newContract.siteName || !newContract.lesseeName) {
      alert("자산명과 임차인명은 필수입니다.");
      return;
    }
    setContracts(prev => [{ ...newContract, id: `NEW_${Date.now()}` }, ...prev]);
    setIsModalOpen(false);
    setNewContract({
      siteName: '', dong: '', ho: '', lesseeName: '', lesseePhone: '', deposit: 0, monthlyRent: 0, startDate: '', endDate: '', status: '계약금', guaranteeInsurance: '가입'
    });
  };

  const filteredContracts = contracts.filter(c => 
    c.siteName.includes(searchTerm) || c.lesseeName.includes(searchTerm)
  );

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
      <motion.div variants={itemVariants} className="bg-white p-4 md:p-6 rounded-[32px] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="bg-blue-600 p-2.5 md:p-3 rounded-xl md:rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <FileSpreadsheet className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <h3 className="text-sm md:text-base font-black text-slate-800">계약정보 일괄 관리</h3>
            <p className="text-[10px] md:text-xs text-slate-400 font-medium">데이터 동기화 및 업로드를 지원합니다.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <button onClick={handleDownloadTemplate} className="flex-1 md:flex-none px-4 md:px-5 py-2.5 md:py-3 bg-slate-100 rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black hover:bg-slate-200 transition-all text-slate-700">템플릿</button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".xlsx, .xls, .csv" 
            className="hidden" 
          />
          <button onClick={() => fileInputRef.current?.click()} className="flex-1 md:flex-none px-4 md:px-6 py-2.5 md:py-3 bg-blue-600 text-white rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all">엑셀 업로드</button>
          
          <button onClick={() => setIsModalOpen(true)} className="flex-1 md:flex-none px-4 md:px-5 py-2.5 md:py-3 bg-slate-900 text-white rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black hover:bg-slate-800 transition-all">단건 등록</button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {[
          { id: 'all', label: '전체 계약', count: contracts.length, color: 'text-slate-900', icon: Database },
          { id: 'expiring', label: '만기 예정', count: contracts.filter(c => c.status === '만기예정').length || 45, color: 'text-orange-600', icon: Clock },
          { id: 'insurance', label: '보증보험', count: contracts.filter(c => c.guaranteeInsurance === '가입').length, color: 'text-blue-600', icon: ShieldCheck },
          { id: 'alert', label: '연체 주의', count: contracts.filter(c => c.status === '연체').length || 12, color: 'text-red-600', icon: AlertTriangle },
        ].map(c => (
          <motion.div whileHover={{ y: -4 }} key={c.id} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-slate-100 relative overflow-hidden group shadow-sm transition-transform">
            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{c.label}</p>
            <p className={`text-2xl md:text-3xl font-black ${c.color}`}>{c.count} <span className="text-[10px] md:text-xs opacity-50 font-sans">건</span></p>
            <c.icon className="absolute right-[-5px] md:right-[-10px] bottom-[-5px] md:bottom-[-10px] w-12 h-12 md:w-16 md:h-16 opacity-5 group-hover:scale-110 transition-transform" />
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm">
        <div className="p-4 md:p-6 border-b border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/30">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="단지명, 임차인 이름 검색..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-9 md:pl-11 pr-4 py-2.5 md:py-3 bg-white border border-slate-200 rounded-xl md:rounded-2xl text-xs md:text-sm outline-none focus:border-blue-500 transition-colors" 
            />
          </div>
          <button className="w-full sm:w-auto p-2.5 md:p-3 bg-white border border-slate-200 rounded-xl md:rounded-2xl text-slate-400 hover:text-blue-600 shadow-sm flex items-center justify-center transition-colors">
            <ListFilter className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap min-w-[800px]">
            <thead className="bg-white text-slate-400 uppercase text-[10px] font-black border-b border-slate-100">
              <tr>
                <th className="px-6 md:px-8 py-4 md:py-5">자산/호실</th>
                <th className="px-4 md:px-6 py-4 md:py-5">임차인</th>
                <th className="px-4 md:px-6 py-4 md:py-5">계약 상세</th>
                <th className="px-4 md:px-6 py-4 md:py-5">기간</th>
                <th className="px-4 md:px-6 py-4 md:py-5">상태</th>
                <th className="px-6 md:px-8 py-4 md:py-5 text-center">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence>
                {filteredContracts.map(row => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={row.id} 
                    className="hover:bg-slate-50 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 md:px-8 py-4 md:py-5">
                      <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{row.siteName}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{row.dong}동 {row.ho}호</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 md:py-5">
                      <p className="font-bold text-slate-700">{row.lesseeName}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{row.lesseePhone}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4 md:py-5">
                      <p className="font-black text-slate-800">
                        <span className="mr-2 px-1.5 py-0.5 text-[10px] rounded bg-indigo-100 text-indigo-700">전세</span>
                        {formatCurrency(row.deposit)}
                      </p>
                    </td>
                    <td className="px-4 md:px-6 py-4 md:py-5">
                      <div className="text-[10px] md:text-xs font-mono text-slate-500">{row.startDate} ~ {row.endDate}</div>
                    </td>
                    <td className="px-4 md:px-6 py-4 md:py-5">
                      <span className="px-2 md:px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-blue-100 text-blue-600">{row.status}</span>
                    </td>
                    <td className="px-6 md:px-8 py-4 md:py-5 text-center">
                      <button className="p-1.5 md:p-2 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg md:rounded-xl transition-all">
                        <MoreHorizontal className="w-4 h-4 md:w-5 md:h-5 text-slate-300" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filteredContracts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Single Registration Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 md:p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-lg md:text-xl font-black text-slate-800">단건 계약 등록</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl transition-colors">
                  <X className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                </button>
              </div>
              <div className="p-4 md:p-8 space-y-4 md:space-y-6 max-h-[60vh] md:max-h-none overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">자산명</label>
                    <input type="text" value={newContract.siteName} onChange={e => setNewContract({...newContract, siteName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="예: 부평코오롱하늘채" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[10px] md:text-xs font-bold text-slate-500">동</label>
                      <input type="text" value={newContract.dong} onChange={e => setNewContract({...newContract, dong: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="107" />
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[10px] md:text-xs font-bold text-slate-500">호</label>
                      <input type="text" value={newContract.ho} onChange={e => setNewContract({...newContract, ho: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="101" />
                    </div>
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">임차인명</label>
                    <input type="text" value={newContract.lesseeName} onChange={e => setNewContract({...newContract, lesseeName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="홍길동" />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">연락처</label>
                    <input type="text" value={newContract.lesseePhone} onChange={e => setNewContract({...newContract, lesseePhone: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="010-0000-0000" />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">보증금 (원)</label>
                    <input type="number" value={newContract.deposit || ''} onChange={e => setNewContract({...newContract, deposit: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="150000000" />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">월세 (원)</label>
                    <input type="number" value={newContract.monthlyRent || ''} onChange={e => setNewContract({...newContract, monthlyRent: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="0" />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">계약 시작일</label>
                    <input type="date" value={newContract.startDate} onChange={e => setNewContract({...newContract, startDate: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500">계약 종료일</label>
                    <input type="date" value={newContract.endDate} onChange={e => setNewContract({...newContract, endDate: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm outline-none focus:border-blue-500 focus:bg-white transition-all" />
                  </div>
                </div>
              </div>
              <div className="p-4 md:p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2 md:gap-3">
                <button onClick={() => setIsModalOpen(false)} className="px-4 md:px-6 py-2.5 md:py-3 bg-white border border-slate-200 rounded-xl md:rounded-2xl text-xs md:text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">취소</button>
                <button onClick={handleSaveSingle} className="px-4 md:px-6 py-2.5 md:py-3 bg-blue-600 rounded-xl md:rounded-2xl text-xs md:text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all">등록하기</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
