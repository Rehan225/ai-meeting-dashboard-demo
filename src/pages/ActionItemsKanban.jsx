import React from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  Clock, 
  User, 
  Calendar, 
  FileText,
  AlertTriangle,
  MoveRight
} from 'lucide-react';

export default function ActionItemsKanban() {
  const { actionItems, updateActionItemStatus, selectMeeting } = useMeetings();

  const columns = [
    { id: 'Pending', title: 'Pending', countColor: 'text-slate-400 bg-slate-800', dotColor: 'bg-slate-500' },
    { id: 'In Progress', title: 'In Progress', countColor: 'text-blue-400 bg-blue-500/10', dotColor: 'bg-blue-500' },
    { id: 'Completed', title: 'Completed', countColor: 'text-green-400 bg-green-500/10', dotColor: 'bg-green-500' }
  ];

  // Drag and drop handlers (native HTML5)
  const handleDragStart = (e, itemId) => {
    e.dataTransfer.setData('text/plain', itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    if (itemId) {
      updateActionItemStatus(itemId, targetStatus);
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Low': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-slate-700/10 text-slate-400 border-slate-700/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Action Items Kanban</h2>
        <p className="text-sm text-slate-400 mt-1">
          Drag and drop tasks between columns to update status, or click to view source meetings.
        </p>
      </div>

      {/* Kanban Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {columns.map((col) => {
          const colTasks = actionItems.filter(item => item.status === col.id);

          return (
            <div 
              key={col.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
              className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 min-h-[500px] flex flex-col"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                  <span className="text-sm font-bold text-slate-200">{col.title}</span>
                </div>
                <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${col.countColor}`}>
                  {colTasks.length}
                </span>
              </div>

              {/* Task Cards Container */}
              <div className="flex-1 space-y-4 overflow-y-auto max-h-[600px] pr-1">
                {colTasks.length === 0 ? (
                  <div className="h-32 border border-dashed border-slate-800 rounded-lg flex items-center justify-center text-xs text-slate-500 italic">
                    Drag tasks here
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      className="p-4 rounded-lg bg-slate-800/70 border border-slate-700/60 shadow-md cursor-grab active:cursor-grabbing hover:border-slate-600 transition-all duration-150 relative group"
                    >
                      <div className="space-y-3">
                        {/* Task Title */}
                        <h4 className="text-sm font-semibold text-slate-200 leading-snug group-hover:text-blue-400 transition">
                          {task.task}
                        </h4>

                        {/* Meeting Context */}
                        <button 
                          onClick={() => selectMeeting(task.meetingId)}
                          className="flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-blue-400 transition text-left"
                        >
                          <FileText className="w-3 h-3 text-slate-500 flex-shrink-0" />
                          <span className="truncate max-w-[200px]">{task.meetingName}</span>
                        </button>

                        {/* Footer details */}
                        <div className="flex items-center justify-between pt-2.5 border-t border-slate-800/60 text-[10px] text-slate-400">
                          <div className="flex items-center gap-2">
                            <span className="p-0.5 rounded bg-slate-700/40 text-slate-400">
                              <User className="w-3 h-3" />
                            </span>
                            <span className="font-medium">{task.assignee}</span>
                          </div>

                          <div className="flex items-center gap-2 font-mono">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            <span>{task.deadline}</span>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="flex items-center justify-between pt-1">
                          <span className={`inline-flex px-1.5 py-0.5 rounded text-[9px] font-bold border uppercase tracking-wider ${getPriorityStyle(task.priority)}`}>
                            {task.priority} Priority
                          </span>
                          
                          {/* Easy Status Toggle Trigger (Mobile helper since mobile doesn't support drag easily) */}
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {col.id !== 'Pending' && (
                              <button
                                onClick={() => updateActionItemStatus(task.id, col.id === 'Completed' ? 'In Progress' : 'Pending')}
                                className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-[8px] font-bold"
                                title="Move Left"
                              >
                                &larr;
                              </button>
                            )}
                            {col.id !== 'Completed' && (
                              <button
                                onClick={() => updateActionItemStatus(task.id, col.id === 'Pending' ? 'In Progress' : 'Completed')}
                                className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-[8px] font-bold"
                                title="Move Right"
                              >
                                &rarr;
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
