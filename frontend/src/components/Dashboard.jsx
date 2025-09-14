import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import DashboardHome from './DashboardHome';
import SalesPage from './SalesPage';
import OrdersPage from './OrdersPage';
import InventoryPage from './InventoryPage';
import ProfilePage from './ProfilePage';
import SettingsPage from './SettingsPage';

const Dashboard = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarMode, setSidebarMode] = useState('full'); // full, mini, hidden
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      if (mobile) {
        setSidebarMode('hidden');
        setSidebarOpen(false);
      } else if (window.innerWidth < 1024) {
        setSidebarMode('mini');
        setSidebarOpen(true);
      } else {
        setSidebarMode('full');
        setSidebarOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    if (isMobile) {
      setSidebarOpen(!sidebarOpen);
    } else {
      if (sidebarMode === 'full') {
        setSidebarMode('mini');
      } else if (sidebarMode === 'mini') {
        setSidebarMode('hidden');
        setSidebarOpen(false);
      } else {
        setSidebarMode('full');
        setSidebarOpen(true);
      }
    }
  };

  const getSidebarWidth = () => {
    if (!sidebarOpen) return '0px';
    if (sidebarMode === 'mini') return '80px';
    return '280px';
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar 
        open={sidebarOpen}
        mode={sidebarMode}
        isMobile={isMobile}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div 
        className="flex-1 flex flex-col transition-all duration-300 ease-in-out"
        style={{ 
          marginLeft: isMobile ? '0px' : getSidebarWidth()
        }}
      >
        {/* Top Navigation */}
        <TopNavbar 
          user={user}
          onLogout={onLogout}
          onToggleSidebar={toggleSidebar}
          sidebarOpen={sidebarOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/profile" element={<ProfilePage user={user} />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;