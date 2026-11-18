import React, { useState } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  LayoutDashboard, 
  UploadCloud, 
  FileText, 
  Search, 
  CheckSquare, 
  Bell, 
  Settings, 
  Activity,
  Menu,
  X,
  Sparkles
} from 'lucide-react';

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { activePage, setActivePage, notifications, meetings } = useMeetings();

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const pendingMeetings = meetings.filter(m => m.status === 'Pending').length;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'Upload Meeting', icon: UploadCloud, badge: pendingMeetings ? '...' : null, badgeColor: 'bg-brand-warning' },
    { id: 'meetings', label: 'Meetings', icon: FileText },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'action-items', label: 'Action Items', icon: CheckSquare },
    { 
      id: 'notifications', 
      label: 'Notifications', 
      icon: Bell, 
      badge: unreadNotifications > 0 ? unreadNotifications : null,
      badgeColor: 'bg-brand-danger'
    },
    { id: 'monitoring', label: 'System Health', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileOpen(false); // Close mobile drawer on navigation
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-300">
      {/* Workspace Header / Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800/80">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 shadow-lg shadow-blue-500/30">
          <Sparkles className="w-5 h-5 text-white animate-pulse-subtle" />
        </div>
        <div>
          <h1 className="font-bold text-sm text-slate-100 tracking-tight leading-none">AuraSummary</h1>
          <span className="text-[10px] text-slate-500 font-medium">Enterprise Plan</span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <div className="px-3 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Workspace
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id || (item.id === 'meetings' && activePage === 'meeting-details');
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all group duration-150 ${
                isActive
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                  : 'hover:bg-slate-800/50 hover:text-slate-100 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`px-2 py-0.5 text-[10px] font-bold text-white rounded-full ${item.badgeColor || 'bg-slate-700'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Workspace Profile Summary */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-sm">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/40 cursor-pointer">
          <div className="relative w-8 h-8 rounded-full bg-slate-700 overflow-hidden border border-slate-600">
            <div className="absolute inset-0 flex items-center justify-center font-bold text-xs text-blue-400">
              RU
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-200 truncate">Rehan User</p>
            <p className="text-[10px] text-slate-500 truncate">rehan@aurasummary.ai</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Sidebar is always visible on desktop, hidden on mobile) */}
      <aside className="hidden lg:flex lg:flex-shrink-0 lg:w-64 lg:flex-col h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Visible when burger menu is open) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer Panel */}
          <div className="relative flex flex-col flex-1 w-full max-w-xs bg-slate-900 animate-slide-in">
            {/* Close Button */}
            <div className="absolute top-4 right-4 z-10">
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 border border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
