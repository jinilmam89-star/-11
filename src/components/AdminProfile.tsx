import React, { useState } from 'react';
import { User, Save, ShieldCheck, Briefcase } from 'lucide-react';

export default function AdminProfile({ profile, setProfile }: { profile: any, setProfile: (p: any) => void }) {
  const [formData, setFormData] = useState(profile);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="max-w-2xl bg-white p-8 md:p-10 rounded-[32px] shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-900/20">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">관리자 프로필 설정</h2>
            <p className="text-sm font-medium text-slate-500 mt-1">시스템에 표시되는 관리자의 기본 정보를 수정할 수 있습니다.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">이름</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-800"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">직책 / 직급</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-800"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">계정 ID (변경 불가)</label>
              <input
                type="text"
                value="admin"
                disabled
                className="w-full bg-slate-100 border-2 border-slate-100 rounded-2xl py-4 px-4 outline-none font-bold text-slate-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="pt-6 flex items-center gap-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" /> 변경사항 저장
            </button>
          </div>
          
          {isSaved && (
            <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-sm font-bold text-center animate-in slide-in-from-bottom-2">
              프로필 정보가 성공적으로 업데이트되었습니다.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
