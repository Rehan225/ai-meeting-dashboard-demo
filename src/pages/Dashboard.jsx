import React, { useState } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Activity,
  Plus
} from 'lucide-react';

export default function Dashboard() {
  const { meetings, actionItems, selectMeeting, setActivePage } = useMeetings();
  const [hoveredBar, setHoveredBar] = useState(null);

  // Compute metrics
  const totalMeetings = meetings.length;
  const processedMeetings = meetings.filter(m => m.status === 'Processed').length;
  const pendingMeetings = meetings.filter(m => m.status === 'Pending').length;
  const totalActionItems = actionItems.length;

  const kpis = [
    { title: 'Total Meetings', value: totalMeetings, change: '+12% vs last week', icon: FileText, color: 'text-blue-500', glow: 'shadow-blue-500/10' },
    { title: 'Processed', value: processedMeetings, change: '100% transcription rate', icon: CheckCircle2, color: 'text-green-500', glow: 'shadow-green-500/10' },
    { title: 'Pending', value: pendingMeetings, change: 'Avg. processing 5s', icon: Clock, color: 'text-amber-500', glow: 'shadow-amber-500/10' },
    { title: 'Action Items', value: totalActionItems, change: '8 unresolved tasks', icon: AlertTriangle, color: 'text-red-500', glow: 'shadow-red-500/10' },
  ];

  // SVG Chart Data - Meetings Processed Per Week
  // 5 weeks of data
  const weekData = [
    { week: 'W1', count: 4 },
    { week: 'W2', count: 8 },
    { week: 'W3', count: 12 },
    { week: 'W4', count: 6 },
    { week: 'W5', count: 15 },
  ];
  const maxCount = Math.max(...weekData.map(d => d.count));

  // Pie chart calculation
  const totalTranscriptions = 234;
  const summaryGenStats = [
    { name: 'Direct Ingestion', value: 142, color: '#3B82F6' },
    { name: 'Audio Uploads', value: 68, color: '#10B981' },
    { name: 'API Integrations', value: 24, color: '#F59E0B' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 rounded-2xl glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Welcome back, Rehan</h2>
          <p className="text-sm text-slate-400 mt-1">Here is a snapshot of your workspace analytics and recent meetings.</p>
        </div>
        <button
          onClick={() => setActivePage('upload')}
          className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 transition rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Meeting</span>
        </button>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className={`p-6 rounded-xl glass-panel relative overflow-hidden flex flex-col justify-between h-36 border border-slate-800/80 shadow-md ${kpi.glow}`}>
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium text-slate-400">{kpi.title}</span>
                <span className={`p-2 rounded-lg bg-slate-800 border border-slate-700/60 ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div>
                <span className="text-3xl font-extrabold text-slate-100">{kpi.value}</span>
                <span className="block text-[11px] text-slate-500 font-semibold mt-1">{kpi.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Meetings Processed (SVG Custom Chart) */}
        <div className="lg:col-span-2 p-6 rounded-xl glass-panel flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-200">Meetings Processed Per Week</h3>
              <p className="text-xs text-slate-500">Weekly breakdown of summarized sessions</p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+34% MoM</span>
            </div>
          </div>

          <div className="flex-1 flex items-end justify-between h-48 px-4 border-b border-slate-800/80 pb-4">
            {weekData.map((d, i) => {
              const heightPct = (d.count / maxCount) * 80; // Scale max count to 80% of space
              return (
                <div 
                  key={i} 
                  className="flex flex-col items-center group relative w-16"
                  onMouseEnter={() => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* Tooltip */}
                  {hoveredBar === i && (
                    <div className="absolute -top-10 px-2 py-1 bg-slate-800 border border-slate-700 rounded text-[10px] font-bold text-slate-200 shadow-md whitespace-nowrap">
                      {d.count} Meetings
                    </div>
                  )}
                  {/* Animated Bar */}
                  <div 
                    style={{ height: `${heightPct}%` }}
                    className={`w-10 rounded-t-md transition-all duration-300 ${
                      hoveredBar === i 
                        ? 'bg-blue-500 shadow-lg shadow-blue-500/40' 
                        : 'bg-blue-600/60 hover:bg-blue-500 border border-blue-500/20'
                    }`}
                  />
                  <span className="text-xs text-slate-500 mt-2 font-medium">{d.week}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Generation Statistics */}
        <div className="p-6 rounded-xl glass-panel flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-200">Ingestion Statistics</h3>
            <p className="text-xs text-slate-500">Breakdown of meeting sources</p>
          </div>

          <div className="my-4 flex justify-center relative items-center h-32">
            {/* SVG Donut Chart */}
            <svg width="120" height="120" viewBox="0 0 40 40" className="transform -rotate-90">
              {/* Back Circle */}
              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#1E293B" strokeWidth="4" />
              {/* Segment 1: Ingestion (142 / 234 = ~60.7%) */}
              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#3B82F6" strokeWidth="4" 
                strokeDasharray="60.7 39.3" strokeDashoffset="0" />
              {/* Segment 2: Uploads (68 / 234 = ~29%) */}
              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#10B981" strokeWidth="4" 
                strokeDasharray="29 71" strokeDashoffset="-60.7" />
              {/* Segment 3: Integrations (24 / 234 = ~10.3%) */}
              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#F59E0B" strokeWidth="4" 
                strokeDasharray="10.3 89.7" strokeDashoffset="-89.7" />
            </svg>
            <div className="absolute text-center">
              <span className="text-xl font-bold text-slate-100">{totalTranscriptions}</span>
              <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Total</span>
            </div>
          </div>

          <div className="space-y-2 mt-2">
            {summaryGenStats.map((stat, i) => (
              <div key={i} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stat.color }}></span>
                  <span className="text-slate-400 font-medium">{stat.name}</span>
                </div>
                <span className="text-slate-200 font-bold">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Meetings Table */}
      <div className="p-6 rounded-xl glass-panel">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-200">Recent Meetings</h3>
            <p className="text-xs text-slate-500">Overview of latest uploaded audio files and transcripts</p>
          </div>
          <button 
            onClick={() => setActivePage('meetings')}
            className="flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-blue-400 transition"
          >
            <span>View All Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 font-medium text-xs">
                <th className="pb-3 pr-4 font-bold">Meeting Name</th>
                <th className="pb-3 px-4 font-bold">Upload Date</th>
                <th className="pb-3 px-4 font-bold">Status</th>
                <th className="pb-3 px-4 font-bold">Duration</th>
                <th className="pb-3 pl-4 text-right font-bold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {meetings.slice(0, 4).map((meet) => (
                <tr key={meet.id} className="hover:bg-slate-800/25 transition-all group">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/15">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-200 block truncate max-w-xs">{meet.name}</span>
                        <span className="text-[10px] text-slate-500 block truncate max-w-xs">{meet.description || 'No description provided'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-400 font-medium text-xs">
                    {meet.uploadDate}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold border ${
                      meet.status === 'Processed'
                        ? 'bg-green-500/10 border-green-500/20 text-green-400'
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400 animate-pulse'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${meet.status === 'Processed' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`}></span>
                      {meet.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-400 text-xs font-mono">
                    {meet.duration}
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <button
                      onClick={() => selectMeeting(meet.id)}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700/90 text-xs font-bold text-slate-200 border border-slate-700/80 rounded transition group-hover:border-blue-500/40"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
