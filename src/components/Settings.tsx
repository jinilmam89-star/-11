import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Smartphone, Shield, Users, FileText, Database, Download, Upload, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('basic');
  
  // Basic Settings State
  const [notifications, setNotifications] = useState(true);
  const [mobileSync, setMobileSync] = useState(true);
  const [privacyMasking, setPrivacyMasking] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  // Authority Management State
  const [approvers, setApprovers] = useState([
    { id: 1, name: '김대표', role: '대표이사', level: '최종 승인자' },
    { id: 2, name: '이이사', role: '관리이사', level: '중간 승인자' },
    { id: 3, name: '박팀장', role: '운영팀장', level: '1차 승인자' },
  ]);

  // Template Management State
  const [templates, setTemplates] = useState([
    { id: 1, name: '표준임대차계약서', type: '법정 서식', lastUpdated: '2026-01-15', status: '사용 중' },
    { id: 2, name: '내용증명서 (연체)', type: '사내 서식', lastUpdated: '2026-02-20', status: '사용 중' },
    { id: 3, name: '포괄양수도계약서', type: '법정 서식', lastUpdated: '2025-11-10', status: '검토 필요' },
  ]);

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

  const renderBasicSettings = () => (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg md:text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-blue-600" />
          시스템 기본 설정
        </h3>
        
        <div className="space-y-4">
          <motion.div whileHover={{ scale: 1.01 }} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 gap-4 transition-colors hover:border-blue-200">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">실시간 알림 (Push/Email)</p>
                <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">계약 만기, 연체 발생 시 즉시 알림을 받습니다.</p>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setNotifications(!notifications)} className="text-blue-600 self-end sm:self-auto">
              {notifications ? <ToggleRight className="w-8 h-8 md:w-10 md:h-10" /> : <ToggleLeft className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />}
            </motion.button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.01 }} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 gap-4 transition-colors hover:border-indigo-200">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 md:w-6 md:h-6 text-indigo-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">모바일 앱 동기화</p>
                <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">현장 점검 시 모바일 기기와 데이터를 실시간 동기화합니다.</p>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMobileSync(!mobileSync)} className="text-blue-600 self-end sm:self-auto">
              {mobileSync ? <ToggleRight className="w-8 h-8 md:w-10 md:h-10" /> : <ToggleLeft className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />}
            </motion.button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.01 }} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 gap-4 transition-colors hover:border-emerald-200">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">개인정보 마스킹 처리</p>
                <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">임차인의 주민번호, 연락처 등 민감 정보를 마스킹(*처리)합니다.</p>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setPrivacyMasking(!privacyMasking)} className="text-blue-600 self-end sm:self-auto">
              {privacyMasking ? <ToggleRight className="w-8 h-8 md:w-10 md:h-10" /> : <ToggleLeft className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />}
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderAuthorityAndTemplates = () => (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      {/* 사내 승인 권한 관리 */}
      <motion.div variants={itemVariants} className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <h3 className="text-lg md:text-xl font-black text-slate-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            사내 승인 권한 관리
          </h3>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 md:px-5 py-2 md:py-2.5 bg-slate-900 text-white text-xs md:text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors self-start sm:self-auto"
          >
            + 권한 추가
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[500px]">
            <thead className="bg-slate-50 text-slate-500 font-bold text-[10px] md:text-xs uppercase rounded-xl">
              <tr>
                <th className="px-4 py-3 md:py-4 rounded-tl-xl whitespace-nowrap">이름</th>
                <th className="px-4 py-3 md:py-4 whitespace-nowrap">직책</th>
                <th className="px-4 py-3 md:py-4 whitespace-nowrap">승인 권한 레벨</th>
                <th className="px-4 py-3 md:py-4 rounded-tr-xl text-center whitespace-nowrap">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {approvers.map(approver => (
                <tr key={approver.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3 md:py-4 font-bold text-slate-800 whitespace-nowrap text-xs md:text-sm">{approver.name}</td>
                  <td className="px-4 py-3 md:py-4 text-slate-600 whitespace-nowrap text-xs md:text-sm">{approver.role}</td>
                  <td className="px-4 py-3 md:py-4 whitespace-nowrap">
                    <span className="px-2.5 md:px-3 py-1 md:py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] md:text-xs font-bold">
                      {approver.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 md:py-4 text-center whitespace-nowrap">
                    <button className="text-[10px] md:text-xs text-slate-400 hover:text-blue-600 font-bold underline underline-offset-2 transition-colors">수정</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* 법정 서식 템플릿 관리 */}
      <motion.div variants={itemVariants} className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <h3 className="text-lg md:text-xl font-black text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            법정 서식 및 템플릿 관리
          </h3>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 md:px-5 py-2 md:py-2.5 bg-slate-900 text-white text-xs md:text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors self-start sm:self-auto"
          >
            + 새 템플릿 등록
          </motion.button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map(template => (
            <motion.div 
              whileHover={{ y: -4, scale: 1.01 }}
              key={template.id} 
              className="p-4 md:p-5 border border-slate-100 rounded-2xl bg-slate-50 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer group shadow-sm hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-3 md:mb-4">
                <span className={`px-2 md:px-2.5 py-1 md:py-1.5 rounded-md text-[10px] font-bold ${template.type === '법정 서식' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-700'}`}>
                  {template.type}
                </span>
                <span className={`px-2 md:px-2.5 py-1 md:py-1.5 rounded-md text-[10px] font-bold ${template.status === '사용 중' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                  {template.status}
                </span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1 md:mb-2 group-hover:text-blue-700 text-sm md:text-base transition-colors">{template.name}</h4>
              <p className="text-[10px] md:text-xs text-slate-400">최근 업데이트: {template.lastUpdated}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );

  const renderDataManagement = () => (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg md:text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-600" />
          데이터 및 백업 관리
        </h3>

        <div className="space-y-4 md:space-y-6">
          <motion.div whileHover={{ scale: 1.01 }} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 gap-4 transition-colors hover:border-blue-200">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                <Database className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm md:text-base">자동 백업 활성화</p>
                <p className="text-[10px] md:text-xs text-slate-500 mt-0.5">매일 자정(00:00)에 모든 데이터를 안전하게 자동 백업합니다.</p>
              </div>
            </div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setAutoBackup(!autoBackup)} className="text-blue-600 self-end sm:self-auto">
              {autoBackup ? <ToggleRight className="w-8 h-8 md:w-10 md:h-10" /> : <ToggleLeft className="w-8 h-8 md:w-10 md:h-10 text-slate-400" />}
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -4, scale: 1.01 }}
              className="p-6 md:p-8 rounded-[24px] border-2 border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center text-center gap-3 md:gap-4 cursor-pointer group shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                <Download className="w-6 h-6 md:w-8 md:h-8 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm md:text-base">수동 백업 다운로드</h4>
                <p className="text-[10px] md:text-xs text-slate-500 mt-1 md:mt-2">현재까지의 모든 데이터를 압축 파일(.zip)로 다운로드합니다.</p>
              </div>
              <button className="mt-2 md:mt-3 px-4 md:px-5 py-2 md:py-2.5 bg-white border border-slate-200 rounded-xl text-xs md:text-sm font-bold text-slate-700 group-hover:border-blue-300 group-hover:text-blue-700 transition-colors shadow-sm">
                다운로드 실행
              </button>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4, scale: 1.01 }}
              className="p-6 md:p-8 rounded-[24px] border-2 border-dashed border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/30 transition-all flex flex-col items-center justify-center text-center gap-3 md:gap-4 cursor-pointer group shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
                <Upload className="w-6 h-6 md:w-8 md:h-8 text-slate-500 group-hover:text-emerald-600 transition-colors" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm md:text-base">백업 데이터 복원</h4>
                <p className="text-[10px] md:text-xs text-slate-500 mt-1 md:mt-2">이전에 다운로드한 백업 파일을 업로드하여 시스템을 복원합니다.</p>
              </div>
              <button className="mt-2 md:mt-3 px-4 md:px-5 py-2 md:py-2.5 bg-white border border-slate-200 rounded-xl text-xs md:text-sm font-bold text-slate-700 group-hover:border-emerald-300 group-hover:text-emerald-700 transition-colors shadow-sm">
                복원 파일 선택
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">환경설정</h2>
          <p className="text-xs md:text-sm text-slate-500 font-medium mt-1">시스템 기본 설정, 권한, 서식 및 데이터를 관리합니다.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/50 rounded-2xl w-fit mb-6 md:mb-8">
        {[
          { id: 'basic', label: '기본 설정' },
          { id: 'authority', label: '권한 및 서식 관리' },
          { id: 'data', label: '데이터 관리' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-blue-600 shadow-sm scale-105' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'basic' && <div key="basic">{renderBasicSettings()}</div>}
          {activeTab === 'authority' && <div key="authority">{renderAuthorityAndTemplates()}</div>}
          {activeTab === 'data' && <div key="data">{renderDataManagement()}</div>}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
