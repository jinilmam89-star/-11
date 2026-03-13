import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Assistant from './components/Assistant';
import ImageStudio from './components/ImageStudio';
import Workflow from './components/Workflow';
import Contract from './components/Contract';
import Payment from './components/Payment';
import CS from './components/CS';
import Sales from './components/Sales';
import Login from './components/Login';
import AdminProfile from './components/AdminProfile';
import Settings from './components/Settings';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [adminProfile, setAdminProfile] = useState({
    name: '최고관리자',
    role: '대표 (Enterprise Tier)'
  });

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'assistant': return <Assistant />;
      case 'imagestudio': return <ImageStudio />;
      case 'workflow': return <Workflow />;
      case 'contract': return <Contract />;
      case 'payment': return <Payment />;
      case 'cs': return <CS />;
      case 'sales': return <Sales />;
      case 'settings': return <Settings />;
      case 'admin': return <AdminProfile profile={adminProfile} setProfile={setAdminProfile} />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={adminProfile} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Topbar 
          activeTab={activeTab} 
          onMenuClick={() => setIsSidebarOpen(true)} 
        />
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 bg-slate-50 scrollbar-hide">
          <div className="max-w-7xl mx-auto h-full pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
