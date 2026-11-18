import React, { useState } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  FileText, 
  Clock, 
  Calendar, 
  MessageSquare, 
  Sparkles, 
  CheckSquare, 
  Search, 
  User, 
  ArrowLeft,
  ChevronDown
} from 'lucide-react';

export default function MeetingDetails() {
  const { 
    meetings, 
    currentMeetingId, 
    setActivePage, 
    updateActionItemStatus 
  } = useMeetings();

  const [activeTab, setActiveTab] = useState('transcript');
  const [transcriptQuery, setTranscriptQuery] = useState('');

  const meeting = meetings.find(m => m.id === currentMeetingId);

  if (!meeting) {
    return (
      <div className="p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800">
        <p className="text-sm font-semibold text-slate-300">Meeting analysis not found.</p>
        <button 
          onClick={() => setActivePage('meetings')}
          className="mt-4 px-4 py-2 bg-blue-600 rounded text-xs font-bold text-white"
        >
          Return to Archives
        </button>
      </div>
    );
  }

  // Filter transcript text based on search
  const filteredTranscript = meeting.transcript.filter(line => 
    line.text.toLowerCase().includes(transcriptQuery.toLowerCase()) ||
    line.speaker.toLowerCase().includes(transcriptQuery.toLowerCase())
  );

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Low': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-slate-700/10 text-slate-400 border-slate-700/20';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'In Progress': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Pending': return 'bg-slate-700/20 text-slate-400 border-slate-700/30';
      default: return 'bg-slate-700/20 text-slate-400 border-slate-700/30';
    }
  };

  const toggleTaskStatus = (itemId, currentStatus) => {
    let nextStatus = 'Pending';
    if (currentStatus === 'Pending') nextStatus = 'In Progress';
    else if (currentStatus === 'In Progress') nextStatus = 'Completed';
    else nextStatus = 'Pending';
    
    updateActionItemStatus(itemId, nextStatus);
  };

  return (
    <div className="space-y-6">
      {/* Back button and Meta */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={() => setActivePage('meetings')}
          className="self-start flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Directory</span>
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-100 tracking-tight">{meeting.name}</h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">{meeting.description || 'No description provided.'}</p>
          </div>

          <div className="flex items-center gap-4 text-xs bg-slate-900/60 border border-slate-800/80 px-4 py-2.5 rounded-lg text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{meeting.uploadDate}</span>
            </span>
            <span className="w-px h-4 bg-slate-800" />
            <span className="flex items-center gap-1.5 font-mono">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{meeting.duration}</span>
            </span>
            <span className="w-px h-4 bg-slate-800" />
            <span className="inline-flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${meeting.status === 'Processed' ? 'bg-green-500' : 'bg-amber-500'}`} />
              <span>{meeting.status}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-slate-800 gap-6">
        {[
          { id: 'transcript', label: 'Transcript', icon: MessageSquare },
          { id: 'summary', label: 'AI Summary', icon: Sparkles },
          { id: 'action-items', label: 'Action Items', icon: CheckSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-3 text-sm font-semibold transition border-b-2 px-1 -mb-px ${
                isActive 
                  ? 'border-blue-500 text-blue-400' 
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Contexts */}
      <div className="min-h-96">
        
        {/* Tab 1: Transcript */}
        {activeTab === 'transcript' && (
          <div className="space-y-4 animate-fade-in">
            {meeting.status === 'Pending' ? (
              <div className="p-8 text-center bg-slate-900/60 rounded-xl border border-slate-800">
                <p className="text-sm font-medium text-slate-400">Audio transcription is currently running. Check back in a few seconds.</p>
              </div>
            ) : (
              <>
                {/* Search inside transcript */}
                <div className="relative max-w-md">
                  <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search transcript phrases..."
                    value={transcriptQuery}
                    onChange={(e) => setTranscriptQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg glass-input"
                  />
                </div>

                {/* Ingress Dialogue List */}
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {filteredTranscript.length === 0 ? (
                    <p className="text-xs text-slate-500 italic p-4 text-center">No dialogues found matching search query.</p>
                  ) : (
                    filteredTranscript.map((line, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:bg-slate-900/60 transition duration-150">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-blue-400">{line.speaker}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{line.timestamp}</span>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{line.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Tab 2: AI Summary */}
        {activeTab === 'summary' && (
          <div className="space-y-6 animate-fade-in">
            {/* Executive Summary Card */}
            <div className="p-6 rounded-xl glass-panel relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
              <h3 className="text-base font-bold text-slate-200 mb-3 flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-blue-500" />
                <span>Executive Summary</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{meeting.summary}</p>
            </div>

            {/* Grid for key points and decisions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Discussion Points */}
              <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800">
                <h4 className="text-sm font-bold text-slate-200 mb-3 uppercase tracking-wider text-slate-400">Key Discussion Points</h4>
                {meeting.keyPoints.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No summary points generated yet.</p>
                ) : (
                  <ul className="space-y-2.5">
                    {meeting.keyPoints.map((pt, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Decisions Made */}
              <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800">
                <h4 className="text-sm font-bold text-slate-200 mb-3 uppercase tracking-wider text-slate-400">Decisions Made</h4>
                {meeting.decisions.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">No major decisions recorded during this session.</p>
                ) : (
                  <ul className="space-y-2.5">
                    {meeting.decisions.map((dec, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                        <span className="leading-relaxed">{dec}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Action Items */}
        {activeTab === 'action-items' && (
          <div className="space-y-4 animate-fade-in">
            {meeting.actionItems.length === 0 ? (
              <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-xl">
                <CheckSquare className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400 font-medium">No action items recorded for this meeting.</p>
              </div>
            ) : (
              <div className="p-1 rounded-xl bg-slate-900/40 border border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500 font-bold text-xs bg-slate-900/80">
                        <th className="py-3.5 px-4">Task Details</th>
                        <th className="py-3.5 px-4">Assignee</th>
                        <th className="py-3.5 px-4">Priority</th>
                        <th className="py-3.5 px-4">Deadline</th>
                        <th className="py-3.5 px-4">Status (Click to toggle)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {meeting.actionItems.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-800/25 transition">
                          <td className="py-4 px-4 font-semibold text-slate-200">
                            {item.task}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="p-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400">
                                <User className="w-3.5 h-3.5" />
                              </span>
                              <span className="text-slate-300 font-medium">{item.assignee}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold border ${getPriorityColor(item.priority)}`}>
                              {item.priority}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                            {item.deadline}
                          </td>
                          <td className="py-4 px-4">
                            <button
                              onClick={() => toggleTaskStatus(item.id, item.status)}
                              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border transition cursor-pointer hover:opacity-85 ${getStatusColor(item.status)}`}
                            >
                              <span>{item.status}</span>
                              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
