import React, { useState } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { FileText, Search, Clock, Calendar, CheckSquare, Sparkles } from 'lucide-react';

export default function MeetingsList() {
  const { meetings, selectMeeting } = useMeetings();
  const [filter, setFilter] = useState('all');
  const [localQuery, setLocalQuery] = useState('');

  // Filter meetings
  const filteredMeetings = meetings.filter(m => {
    // Tab filter
    if (filter === 'processed' && m.status !== 'Processed') return false;
    if (filter === 'pending' && m.status !== 'Pending') return false;
    
    // Search query
    if (localQuery) {
      const q = localQuery.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        (m.description && m.description.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Meeting Archives</h2>
          <p className="text-sm text-slate-400 mt-1">Directory of all transcribed conversations and summaries.</p>
        </div>

        {/* Directory Search */}
        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search directory..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg glass-input"
          />
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex border-b border-slate-800/80 gap-6 pb-px">
        {[
          { id: 'all', label: 'All Meetings' },
          { id: 'processed', label: 'Processed' },
          { id: 'pending', label: 'Pending' }
        ].map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`pb-3 text-sm font-semibold transition border-b-2 px-1 relative -mb-px ${
                isActive 
                  ? 'border-blue-500 text-blue-400' 
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
              {tab.id === 'pending' && meetings.some(m => m.status === 'Pending') && (
                <span className="absolute top-1.5 right-[-8px] flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Meeting Directory List */}
      {filteredMeetings.length === 0 ? (
        <div className="p-12 text-center rounded-xl bg-slate-900/40 border border-slate-800">
          <FileText className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-400">No meetings found matching parameters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {filteredMeetings.map((meet) => (
            <div 
              key={meet.id} 
              onClick={() => selectMeeting(meet.id)}
              className="p-5 rounded-xl glass-panel glass-panel-hover flex flex-col justify-between h-48 border border-slate-800 cursor-pointer group"
            >
              <div>
                <div className="flex justify-between items-start gap-3">
                  <h3 className="font-bold text-slate-100 group-hover:text-blue-400 transition truncate max-w-xs sm:max-w-md">
                    {meet.name}
                  </h3>
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    meet.status === 'Processed'
                      ? 'bg-green-500/10 border-green-500/20 text-green-400'
                      : 'bg-amber-500/10 border-amber-500/20 text-amber-400 animate-pulse'
                  }`}>
                    {meet.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {meet.description || 'No agenda or meeting description entered.'}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/60 text-slate-400 text-xs">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{meet.uploadDate}</span>
                  </span>
                  <span className="flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{meet.duration}</span>
                  </span>
                  {meet.actionItems.length > 0 && (
                    <span className="flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-slate-500" />
                      <span>{meet.actionItems.length} Actions</span>
                    </span>
                  )}
                </div>

                <span className="text-[10px] font-bold text-blue-500 group-hover:translate-x-1 transition duration-150 inline-flex items-center gap-1">
                  Analyze <Sparkles className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
