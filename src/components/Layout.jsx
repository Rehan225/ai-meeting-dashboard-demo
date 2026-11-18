import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useMeetings } from '../context/MeetingContext';
import { Menu, Bell, Search, Activity, Sparkles } from 'lucide-react';

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activePage, setActivePage, notifications, searchQuery, setSearchQuery } = useMeetings();

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard':
        return 'Dashboard';
      case 'upload':
        return 'Upload Meeting';
      case 'meetings':
        return 'Meeting Directory';
      case 'meeting-details':
        return 'Meeting Analysis';
      case 'search':
        return 'Global AI Search';
      case 'action-items':
        return 'Action Item Tracker';
      case 'notifications':
        return 'Activity Stream';
      case 'monitoring':
        return 'System Services Telemetry';
      case 'settings':
        return 'Settings & Integrations';
      default:
        return 'AuraSummary';
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      setActivePage('search');
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-brand-background text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Panel Content Area */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-slate-900/60 border-b border-slate-800/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            {/* Hamburger Trigger for Mobile */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700/80 border border-slate-700 transition"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold tracking-tight text-slate-100 hidden sm:block">
              {getPageTitle()}
            </h2>
          </div>

          {/* Quick Actions Panel */}
          <div className="flex items-center gap-4">
            {/* Quick Search */}
            <div className="relative max-w-xs hidden md:block">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Press Enter to search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                className="w-56 pl-9 pr-3 py-1.5 text-xs rounded-lg glass-input focus:w-64 transition-all duration-300"
              />
            </div>

            {/* Ingress System Health Badge */}
            <button 
              onClick={() => setActivePage('monitoring')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20 transition duration-150 text-xs font-semibold"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="hidden sm:inline">System Healthy</span>
            </button>

            {/* Notifications Shortcut */}
            <button 
              onClick={() => setActivePage('notifications')}
              className="relative p-2 rounded-lg bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-slate-100 hover:bg-slate-800 transition duration-150"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-danger text-[9px] font-bold text-white shadow-md">
                  {unreadNotifications}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Dynamic Page Outlet with Custom Scrolling */}
        <main className="flex-1 overflow-y-auto px-6 py-8 relative">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-16">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
