import React, { useState, useEffect } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { Search, FileText, MessageSquare, Sparkles, CheckSquare, ArrowRight } from 'lucide-react';

export default function SearchPage() {
  const { meetings, selectMeeting, setActivePage, searchQuery, setSearchQuery, setCurrentMeetingId } = useMeetings();
  const [results, setResults] = useState({ meetings: [], transcripts: [], summaries: [], actionItems: [] });

  const performSearch = (query) => {
    if (!query.trim()) {
      setResults({ meetings: [], transcripts: [], summaries: [], actionItems: [] });
      return;
    }

    const q = query.toLowerCase();

    const matchedMeetings = [];
    const matchedTranscripts = [];
    const matchedSummaries = [];
    const matchedActionItems = [];

    meetings.forEach(meet => {
      // 1. Check meeting details
      if (meet.name.toLowerCase().includes(q) || (meet.description && meet.description.toLowerCase().includes(q))) {
        matchedMeetings.push(meet);
      }

      // 2. Check transcripts
      meet.transcript.forEach(line => {
        if (line.text.toLowerCase().includes(q)) {
          matchedTranscripts.push({
            meetingId: meet.id,
            meetingName: meet.name,
            speaker: line.speaker,
            timestamp: line.timestamp,
            text: line.text
          });
        }
      });

      // 3. Check summary
      if (meet.summary.toLowerCase().includes(q) || meet.keyPoints.some(pt => pt.toLowerCase().includes(q))) {
        matchedSummaries.push({
          meetingId: meet.id,
          meetingName: meet.name,
          text: meet.summary
        });
      }

      // 4. Check action items
      meet.actionItems.forEach(item => {
        if (item.task.toLowerCase().includes(q) || item.assignee.toLowerCase().includes(q)) {
          matchedActionItems.push({
            meetingId: meet.id,
            meetingName: meet.name,
            id: item.id,
            task: item.task,
            assignee: item.assignee,
            status: item.status
          });
        }
      });
    });

    setResults({
      meetings: matchedMeetings,
      transcripts: matchedTranscripts,
      summaries: matchedSummaries,
      actionItems: matchedActionItems
    });
  };

  // Trigger search on query change (e.g. from top bar search or local input)
  useEffect(() => {
    performSearch(searchQuery);
  }, [searchQuery, meetings]);

  const totalResults = results.meetings.length + results.transcripts.length + results.summaries.length + results.actionItems.length;

  const navigateToResult = (meetingId) => {
    selectMeeting(meetingId);
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl"></div>
        <h2 className="text-xl font-bold text-slate-100">Global AI Search</h2>
        <p className="text-sm text-slate-400 mt-1">Index and search across meeting titles, active transcripts, key summaries, and action assignments.</p>
        
        {/* Large Input Box */}
        <div className="relative mt-6 max-w-2xl">
          <span className="absolute inset-y-0 left-4 flex items-center text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Type search queries (e.g., 'Kafka migration', 'Sarah', 'deadline')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl glass-input text-sm shadow-inner"
            autoFocus
          />
        </div>
      </div>

      {/* Results Section */}
      {searchQuery.trim() !== '' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold uppercase tracking-wider px-1">
            <span>Search Results</span>
            <span>{totalResults} matches found</span>
          </div>

          {totalResults === 0 ? (
            <div className="p-12 text-center rounded-xl bg-slate-900/40 border border-slate-800">
              <Search className="w-8 h-8 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-400">No records matched your search query. Try another keyword.</p>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Category 1: Meetings */}
              {results.meetings.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-blue-500" />
                    <span>Meetings ({results.meetings.length})</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.meetings.map(meet => (
                      <div 
                        key={meet.id}
                        onClick={() => navigateToResult(meet.id)}
                        className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:bg-slate-900/70 transition cursor-pointer flex justify-between items-center group"
                      >
                        <div>
                          <h4 className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition">{meet.name}</h4>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{meet.description}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition flex-shrink-0 ml-4" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category 2: Transcripts */}
              {results.transcripts.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Transcript Matches ({results.transcripts.length})</span>
                  </h3>
                  <div className="space-y-3">
                    {results.transcripts.map((line, idx) => (
                      <div 
                        key={idx}
                        onClick={() => navigateToResult(line.meetingId)}
                        className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:bg-slate-900/70 transition cursor-pointer flex justify-between items-start group"
                      >
                        <div className="space-y-1.5 flex-1 pr-4">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-indigo-400">{line.speaker}</span>
                            <span className="text-[9px] text-slate-500 font-mono">({line.timestamp})</span>
                            <span className="text-[9px] text-slate-600 truncate max-w-[150px]">in {line.meetingName}</span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed italic">
                            "{line.text}"
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition flex-shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category 3: AI Summaries */}
              {results.summaries.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Summary Matches ({results.summaries.length})</span>
                  </h3>
                  <div className="space-y-3">
                    {results.summaries.map((sum, idx) => (
                      <div 
                        key={idx}
                        onClick={() => navigateToResult(sum.meetingId)}
                        className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:bg-slate-900/70 transition cursor-pointer flex justify-between items-start group"
                      >
                        <div className="space-y-1 flex-1 pr-4">
                          <span className="text-[10px] font-bold text-amber-400">AI Summary Context</span>
                          <span className="text-[9px] text-slate-600 block mb-1">in {sum.meetingName}</span>
                          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {sum.text}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-1 transition flex-shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category 4: Action Items */}
              {results.actionItems.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                    <CheckSquare className="w-3.5 h-3.5 text-green-500" />
                    <span>Action Items ({results.actionItems.length})</span>
                  </h3>
                  <div className="space-y-3">
                    {results.actionItems.map((item, idx) => (
                      <div 
                        key={idx}
                        onClick={() => navigateToResult(item.meetingId)}
                        className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:bg-slate-900/70 transition cursor-pointer flex justify-between items-center group"
                      >
                        <div className="space-y-1 flex-1 pr-4">
                          <div className="flex items-center gap-2.5">
                            <span className="text-[10px] font-bold text-green-400">{item.status}</span>
                            <span className="text-[9px] text-slate-500">Assigned to: {item.assignee}</span>
                            <span className="text-[9px] text-slate-600 truncate max-w-[150px]">in {item.meetingName}</span>
                          </div>
                          <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                            {item.task}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-green-400 group-hover:translate-x-1 transition flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      )}

      {/* Default State */}
      {searchQuery.trim() === '' && (
        <div className="py-20 text-center rounded-xl bg-slate-900/20 border border-slate-800/40 border-dashed max-w-xl mx-auto space-y-3">
          <Search className="w-12 h-12 text-slate-700 mx-auto" />
          <h3 className="font-bold text-slate-400 text-sm">Awaiting Search Query</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            Enter a search term above. We index and parse transcription speech waves, summaries, speaker details, and action trackers instantly.
          </p>
        </div>
      )}
    </div>
  );
}
