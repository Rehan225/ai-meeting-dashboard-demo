import React, { useState, useRef, useEffect } from 'react';
import { useMeetings } from '../context/MeetingContext';
import { UploadCloud, FileText, CheckCircle2, RefreshCw, X } from 'lucide-react';

export default function UploadMeeting() {
  const { addMeeting, setActivePage } = useMeetings();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('32:18'); // Default placeholder duration
  
  // Drag & drop state
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  
  // Progress states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStep, setUploadStep] = useState(''); // e.g. Ingestion, Whisper, Analysis
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('audio/') || file.name.endsWith('.mp3') || file.name.endsWith('.wav') || file.name.endsWith('.m4a') || file.name.endsWith('.mp4')) {
        setSelectedFile(file);
        // Autopopulate title if blank
        if (!title) {
          const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
          setTitle(cleanName);
        }
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!title) {
        const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
        setTitle(cleanName);
      }
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadSuccess(false);
  };

  // Upload simulation effect
  useEffect(() => {
    let interval;
    if (isUploading) {
      interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setUploadSuccess(true);
            
            // Add meeting to state
            addMeeting({
              name: title,
              description: description,
              duration: duration
            });

            return 100;
          }

          // Choose sub-process status label
          const next = prev + Math.floor(Math.random() * 8) + 4;
          const capped = Math.min(next, 100);
          
          if (capped < 40) {
            setUploadStep('Uploading audio payload...');
          } else if (capped < 75) {
            setUploadStep('Extracting audio wave data...');
          } else if (capped < 95) {
            setUploadStep('Whisper API speech-to-text ingestion...');
          } else {
            setUploadStep('Generating AI Summary structures...');
          }

          return capped;
        });
      }, 250);
    }
    return () => clearInterval(interval);
  }, [isUploading, title, description, duration]);

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setSelectedFile(null);
    setUploadProgress(0);
    setUploadSuccess(false);
    setIsUploading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="p-6 rounded-2xl glass-panel">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Upload New Meeting</h2>
          <p className="text-sm text-slate-400 mt-1">Upload meeting audio (.mp3, .wav, .m4a) to generate transcription and AI-powered insights.</p>
        </div>

        {/* State 1: Active Progress */}
        {isUploading && (
          <div className="mt-8 p-8 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-4">
            <RefreshCw className="w-10 h-10 text-blue-500 animate-spin mx-auto" />
            <h3 className="font-bold text-slate-200">Processing Meeting</h3>
            <p className="text-xs text-slate-400 font-medium">{uploadStep}</p>
            
            {/* Progress Bar Container */}
            <div className="w-full bg-slate-800 h-2.5 rounded-full max-w-md mx-auto overflow-hidden border border-slate-700">
              <div 
                style={{ width: `${uploadProgress}%` }}
                className="bg-blue-500 h-full rounded-full transition-all duration-300 shadow-lg shadow-blue-500/50"
              />
            </div>
            <span className="text-sm font-bold text-slate-300">{uploadProgress}% Complete</span>
          </div>
        )}

        {/* State 2: Success Screen */}
        {uploadSuccess && (
          <div className="mt-8 p-8 rounded-xl bg-slate-900/60 border border-green-500/20 text-center space-y-4 animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
            <h3 className="font-bold text-slate-200 text-lg">Meeting Uploaded Successfully!</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              "{title}" has been added. Initial transcribing is complete. Summarization will complete in 5 seconds in the background.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button 
                onClick={() => setActivePage('meetings')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 transition rounded-lg text-xs font-bold text-white shadow shadow-blue-500/25"
              >
                Go to Meetings
              </button>
              <button 
                onClick={resetForm}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 transition rounded-lg text-xs font-bold text-slate-300 border border-slate-700"
              >
                Upload Another
              </button>
            </div>
          </div>
        )}

        {/* State 3: Base Form */}
        {!isUploading && !uploadSuccess && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            
            {/* Drag & Drop Box */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={selectedFile ? undefined : onButtonClick}
              className={`p-8 border-2 border-dashed rounded-xl transition text-center cursor-pointer ${
                dragActive 
                  ? 'border-blue-500 bg-blue-500/5' 
                  : 'border-slate-700 hover:border-blue-500/55 hover:bg-slate-800/10'
              } ${selectedFile ? 'cursor-default' : ''}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.mp4"
                onChange={handleFileChange}
                className="hidden"
              />

              {!selectedFile ? (
                <div className="space-y-3">
                  <UploadCloud className="w-10 h-10 text-slate-500 mx-auto" />
                  <div>
                    <p className="text-sm font-semibold text-slate-300">Drag & drop audio file or <span className="text-blue-500 underline cursor-pointer hover:text-blue-400">browse</span></p>
                    <p className="text-xs text-slate-500 mt-1">Supports MP3, WAV, M4A up to 100MB</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-slate-900/80 rounded-lg border border-slate-800 max-w-md mx-auto">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-blue-500" />
                    <div className="text-left">
                      <p className="text-xs font-semibold text-slate-200 truncate max-w-xs">{selectedFile.name}</p>
                      <p className="text-[10px] text-slate-500">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={removeFile}
                    className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Title Ingress */}
            <div className="space-y-2">
              <label htmlFor="title" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Meeting Title
              </label>
              <input
                id="title"
                type="text"
                required
                placeholder="e.g. Q3 Roadmap Planning Session"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
              />
            </div>

            {/* Description Input */}
            <div className="space-y-2">
              <label htmlFor="desc" className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Description & Agenda
              </label>
              <textarea
                id="desc"
                rows="3"
                placeholder="Summarize context or list important key speakers, goals, and agendas..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg glass-input text-sm resize-none"
              />
            </div>

            {/* Grid for Extra Metadata (Duration placeholder) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Audio Duration
                </label>
                <input
                  type="text"
                  placeholder="e.g. 45:12"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg glass-input text-sm"
                />
              </div>
            </div>

            {/* Submit Control */}
            <button
              type="submit"
              disabled={!title || !selectedFile}
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition shadow-md ${
                title && selectedFile 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25 cursor-pointer' 
                  : 'bg-slate-800 text-slate-500 border border-slate-700/60 cursor-not-allowed'
              }`}
            >
              Analyze & Generate Summary
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
