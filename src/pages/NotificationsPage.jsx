import React from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  Bell, 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  Eye, 
  CheckCheck
} from 'lucide-react';

export default function NotificationsPage() {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    setActivePage,
    selectMeeting
  } = useMeetings();

  const getNotifIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const handleNotifClick = (notif) => {
    markNotificationRead(notif.id);
    
    // Attempt to navigate to meetings if matches keywords
    if (notif.message.includes('Q3 Product Strategy Alignment') || notif.message.includes('Alignment')) {
      selectMeeting('meet-1');
    } else if (notif.message.includes('Weekly Ingestion') || notif.message.includes('Sync')) {
      selectMeeting('meet-2');
    } else if (notif.message.includes('Design Feedback') || notif.message.includes('Polish')) {
      selectMeeting('meet-3');
    } else {
      setActivePage('meetings');
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Activity Stream</h2>
          <p className="text-sm text-slate-400 mt-1">Real-time alerts, processing reports, and action assignments.</p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 rounded-lg text-xs font-bold text-slate-300 transition"
          >
            <CheckCheck className="w-4 h-4 text-blue-500" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="p-12 text-center rounded-xl bg-slate-900/40 border border-slate-800">
          <Bell className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-400">Your notification tray is empty.</p>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleNotifClick(notif)}
              className={`p-4 rounded-xl flex items-start gap-4 transition duration-150 cursor-pointer border ${
                notif.read
                  ? 'bg-slate-900/30 border-slate-800/80 hover:bg-slate-900/60'
                  : 'bg-blue-600/[0.03] border-blue-500/20 hover:bg-blue-600/[0.06] shadow-sm relative overflow-hidden'
              }`}
            >
              {/* Unread indicator */}
              {!notif.read && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
              )}

              {/* Notification Icon */}
              <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 flex-shrink-0 mt-0.5">
                {getNotifIcon(notif.type)}
              </div>

              {/* Text content */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className={`text-sm font-bold truncate ${notif.read ? 'text-slate-300' : 'text-slate-100'}`}>
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap ml-4">
                    {notif.time}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {notif.message}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-blue-500 font-bold pt-1.5 opacity-0 hover:opacity-100 transition-opacity">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect target session</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
