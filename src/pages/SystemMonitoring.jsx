import React from 'react';
import { useMeetings } from '../context/MeetingContext';
import { 
  Activity, 
  Cpu, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Server,
  Network
} from 'lucide-react';

export default function SystemMonitoring() {
  const { services } = useMeetings();

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Healthy':
        return {
          bg: 'bg-green-500/10 border-green-500/20 text-green-400',
          dot: 'bg-green-500',
          ping: 'bg-green-400'
        };
      case 'Degraded':
        return {
          bg: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
          dot: 'bg-amber-500',
          ping: 'bg-amber-400'
        };
      case 'Down':
      default:
        return {
          bg: 'bg-red-500/10 border-red-500/20 text-red-400',
          dot: 'bg-red-500',
          ping: 'bg-red-400'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Telemetry Monitoring</h2>
          <p className="text-sm text-slate-400 mt-1">Live infrastructure metrics for AI pipeline microservices.</p>
        </div>

        {/* Global summary status */}
        <div className="flex items-center gap-4 text-xs bg-slate-900/60 border border-slate-800 px-4 py-2.5 rounded-lg text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-semibold text-slate-200">9/9 Nodes Online</span>
          </span>
          <span className="w-px h-4 bg-slate-800" />
          <span>Avg Latency: 98ms</span>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => {
          const style = getStatusStyle(srv.status);
          return (
            <div 
              key={srv.name}
              className="p-5 rounded-xl glass-panel border border-slate-800/80 shadow-md relative overflow-hidden flex flex-col justify-between h-44"
            >
              {/* Card Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded bg-slate-800 border border-slate-700 text-slate-400">
                    <Server className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-sm text-slate-200 truncate max-w-[150px]">{srv.name}</h3>
                </div>

                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${style.bg}`}>
                  <span className="relative flex h-1.5 w-1.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${style.ping}`}></span>
                    <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${style.dot}`}></span>
                  </span>
                  {srv.status}
                </span>
              </div>

              {/* Card Metrics */}
              <div className="space-y-3.5 pt-4">
                {/* Metric 1: Response Time */}
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>Response Time</span>
                  </span>
                  <span className="font-mono text-slate-200 font-bold">{srv.responseTime} ms</span>
                </div>

                {/* Metric 2: Load */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Cpu className="w-3.5 h-3.5 text-slate-500" />
                      <span>Node CPU Load</span>
                    </span>
                    <span className="font-semibold text-slate-300">{srv.load}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden border border-slate-700/40">
                    <div 
                      style={{ width: `${srv.load}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        srv.load > 80 
                          ? 'bg-amber-500' 
                          : srv.load > 50 
                            ? 'bg-blue-400' 
                            : 'bg-green-500'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Network Pipeline Visual Map */}
      <div className="p-6 rounded-xl glass-panel">
        <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-blue-500" />
          <span>System Architecture Topology</span>
        </h3>
        
        {/* Simple visual schematic representing Kafka pipeline flow */}
        <div className="grid grid-cols-5 items-center justify-center p-4 border border-slate-800 rounded-lg bg-slate-900/40 text-center text-xs text-slate-400 font-semibold min-h-36">
          <div className="p-3 border border-slate-800 bg-slate-800/40 rounded-lg shadow-sm">
            API Gateway
          </div>
          <div className="flex justify-center text-blue-500 animate-pulse">&rarr;</div>
          <div className="p-3 border border-blue-500/20 bg-blue-500/5 rounded-lg shadow-md font-bold text-blue-400">
            Kafka Topic Broker
          </div>
          <div className="flex justify-center text-blue-500 animate-pulse">&rarr;</div>
          <div className="space-y-2">
            <div className="p-2 border border-slate-800 bg-slate-800/40 rounded-md shadow-sm">Transcription</div>
            <div className="p-2 border border-slate-800 bg-slate-800/40 rounded-md shadow-sm">Summarizer</div>
          </div>
        </div>
      </div>
    </div>
  );
}
