import React, { useState } from 'react';
import { 
  User, 
  Key, 
  Share2, 
  Calendar, 
  Database, 
  CheckCircle2, 
  Copy, 
  RotateCw,
  Sparkles,
  Info
} from 'lucide-react';

export default function Settings() {
  const [apiKey, setApiKey] = useState('as_live_68f8a1290bbcc18e907d4023');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Integration Toggles
  const [integrations, setIntegrations] = useState([
    { name: 'Zoom Ingestion Sync', desc: 'Auto-import Zoom cloud recordings when meetings conclude.', active: true, icon: '📹' },
    { name: 'Slack Notifications', desc: 'Deliver summaries and action tasks directly to your team channels.', active: true, icon: '💬' },
    { name: 'Notion Integration', desc: 'Sync generated summaries and key decisions to target Notion workspaces.', active: false, icon: '🗒️' },
    { name: 'Linear Tracker Link', desc: 'Generate task tickets inside Linear from identified meeting action items.', active: false, icon: '⚡' }
  ]);

  const handleToggle = (idx) => {
    setIntegrations(prev => prev.map((item, i) => 
      i === idx ? { ...item, active: !item.active } : item
    ));
  };

  const regenerateKey = () => {
    const chars = 'abcdef0123456789';
    let newKey = 'as_live_';
    for (let i = 0; i < 24; i++) {
      newKey += chars[Math.floor(Math.random() * chars.length)];
    }
    setApiKey(newKey);
    setShowKey(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Profile Settings */}
      <div className="p-6 rounded-2xl glass-panel">
        <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
          <User className="w-4.5 h-4.5 text-blue-500" />
          <span>User Profile Preferences</span>
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
            <input 
              type="text" 
              defaultValue="Rehan User" 
              className="w-full px-4 py-2 text-sm rounded-lg glass-input"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Email Address</label>
            <input 
              type="email" 
              defaultValue="rehan@aurasummary.ai" 
              disabled 
              className="w-full px-4 py-2 text-sm rounded-lg glass-input opacity-60 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* API Key Panel */}
      <div className="p-6 rounded-2xl glass-panel">
        <h3 className="text-base font-bold text-slate-200 mb-2 flex items-center gap-2">
          <Key className="w-4.5 h-4.5 text-indigo-500" />
          <span>API Access Credentials</span>
        </h3>
        <p className="text-xs text-slate-500 mb-4">Use this token to upload meetings programmatically or hook up custom API triggers.</p>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 relative font-mono text-xs p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 min-h-11 flex items-center">
            {showKey ? apiKey : '••••••••••••••••••••••••••••••••••••'}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowKey(!showKey)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700/80 rounded-lg text-xs font-bold text-slate-300 transition"
            >
              {showKey ? 'Hide' : 'Reveal'}
            </button>
            <button
              onClick={copyToClipboard}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700/80 rounded-lg text-xs font-bold text-slate-300 transition flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button
              onClick={regenerateKey}
              className="p-2.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700/80 rounded-lg text-slate-300 transition"
              title="Regenerate Token"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div className="p-6 rounded-2xl glass-panel">
        <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Share2 className="w-4.5 h-4.5 text-green-500" />
          <span>SaaS Integrations Connectors</span>
        </h3>

        <div className="divide-y divide-slate-800/80">
          {integrations.map((item, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{item.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 max-w-md">{item.desc}</p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => handleToggle(idx)}
                className={`relative inline-flex h-5 w-10 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  item.active ? 'bg-blue-600' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    item.active ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
