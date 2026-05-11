import React, { useState, useRef } from 'react';
import { Upload, FileVideo, CheckCircle, AlertTriangle, Loader2, Play, Trash2, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import axios from 'axios';

export default function UploadVideo() {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith('video/')) {
      setFile(selectedFile);
      setResult(null);
      setAnalysisProgress(0);
    } else {
      alert("Please upload a valid video file.");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
    setResult(null);
    
    // Simulate upload and analysis progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        finalizeAnalysis();
      }
      setAnalysisProgress(Math.floor(progress));
    }, 400);
  };

  const finalizeAnalysis = async () => {
    try {
      // Small delay to feel realistic
      setTimeout(async () => {
        // Calling our mock backend
        const response = await axios.post('/api/video/analyze-frame', { mock: true });
        setResult(response.data);
        setIsUploading(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setResult({ prediction: 'Error', confidence: 0 });
      setIsUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setAnalysisProgress(0);
    setIsUploading(false);
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <div>
        <h2 className="text-4xl font-black tracking-tight text-white mb-2">
          Video <span className="text-secondary">Analysis</span>
        </h2>
        <p className="text-slate-400 font-medium">Upload archival footage for automated forensic detection.</p>
      </div>

      {!file && !isUploading ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => fileInputRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile && droppedFile.type.startsWith('video/')) setFile(droppedFile);
          }}
          className="glass-card border-2 border-dashed border-white/10 h-[400px] flex flex-col items-center justify-center cursor-pointer group hover:border-secondary/40 transition-all duration-500"
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="video/*"
          />
          <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-secondary/10 transition-all duration-500">
            <Upload className="w-10 h-10 text-white/20 group-hover:text-secondary transition-colors" />
          </div>
          <h3 className="text-xl font-black text-white mb-2">Drop video here</h3>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">or click to browse local files</p>
          <div className="mt-10 flex gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
            <div className="px-4 py-1.5 glass rounded-full text-[10px] font-black tracking-widest text-white uppercase">MP4</div>
            <div className="px-4 py-1.5 glass rounded-full text-[10px] font-black tracking-widest text-white uppercase">AVI</div>
            <div className="px-4 py-1.5 glass rounded-full text-[10px] font-black tracking-widest text-white uppercase">MOV</div>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* File Preview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card bg-black/40 p-2 overflow-hidden relative aspect-video flex items-center justify-center">
              {file && (
                <video 
                  src={URL.createObjectURL(file)} 
                  className="w-full h-full object-contain rounded-xl"
                  controls={!isUploading}
                />
              )}
              {isUploading && (
                <div className="absolute inset-0 bg-bg-dark/80 backdrop-blur-md flex flex-col items-center justify-center p-10">
                   <div className="relative w-32 h-32 mb-8">
                      <svg className="w-full h-full -rotate-90">
                        <circle 
                          cx="64" cy="64" r="60" 
                          fill="transparent" 
                          stroke="rgba(255,255,255,0.05)" 
                          strokeWidth="8"
                        />
                        <circle 
                          cx="64" cy="64" r="60" 
                          fill="transparent" 
                          stroke="#06B6D4" 
                          strokeWidth="8"
                          strokeDasharray={377}
                          strokeDashoffset={377 - (377 * analysisProgress) / 100}
                          strokeLinecap="round"
                          className="transition-all duration-300"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-black text-white">{analysisProgress}%</span>
                      </div>
                   </div>
                   <h4 className="text-xl font-black text-white mb-2 uppercase tracking-tight italic">Analyzing Frames...</h4>
                   <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">Running Neural Inference</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between glass-card py-4 group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                     <FileVideo className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-white text-sm">{file?.name}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">{(file?.size / (1024 * 1024)).toFixed(2)} MB • Ready for scan</p>
                  </div>
               </div>
               {!isUploading && !result && (
                 <button 
                  onClick={reset}
                  className="p-3 text-slate-500 hover:text-accent hover:bg-accent/10 rounded-xl transition-all"
                 >
                    <Trash2 className="w-5 h-5" />
                 </button>
               )}
            </div>
          </div>

          {/* Controls & Results */}
          <div className="space-y-6">
            {!result ? (
              <div className="glass-card flex flex-col justify-between h-full bg-primary/5 border-primary/10">
                <div>
                  <h3 className="font-black text-lg text-white mb-2">Analysis Engine</h3>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">
                    Our AI will perform frame-by-frame feature extraction using CNN models and temporal analysis using LSTM.
                  </p>
                </div>
                
                <div className="mt-10 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                       <span>CNN Confidence Level</span>
                       <span>80% Required</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full w-4/5 bg-secondary/40 shadow-[0_0_10px_#06B6D444]"></div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                       <span>Temporal Depth</span>
                       <span>30 FPS</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full w-full bg-secondary/40 shadow-[0_0_10px_#06B6D444]"></div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleUpload}
                  disabled={isUploading}
                  className={cn(
                    "mt-10 w-full py-4 text-xs font-black uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center justify-center gap-3",
                    isUploading 
                      ? "bg-white/10 text-white/20 cursor-not-allowed" 
                      : "bg-secondary text-bg-dark hover:neon-border-cyan active:scale-95"
                  )}
                >
                  {isUploading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
                  ) : (
                    <><Search className="w-4 h-4" /> Start Forensic Scan</>
                  )}
                </button>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "glass-card border-2 h-full flex flex-col justify-between",
                  result.prediction === 'Violence' ? "border-accent/40 bg-accent/5" : "border-secondary/40 bg-secondary/5"
                )}
              >
                <div>
                   <div className={cn(
                     "w-14 h-14 rounded-2xl flex items-center justify-center mb-6",
                     result.prediction === 'Violence' ? "bg-accent/20 text-accent neon-border-red" : "bg-secondary/20 text-secondary neon-border-cyan"
                   )}>
                     {result.prediction === 'Violence' ? <AlertTriangle className="w-8 h-8" /> : <CheckCircle className="w-8 h-8" />}
                   </div>
                   <h3 className="font-black text-2xl text-white mb-2 uppercase tracking-tight italic">Scan Complete</h3>
                   <div className={cn(
                     "inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white mb-4",
                     result.prediction === 'Violence' ? "bg-accent shadow-[0_0_15px_#F43F5E66]" : "bg-secondary shadow-[0_0_15px_#06B6D466]"
                   )}>
                     Classification: {result.prediction}
                   </div>
                   <p className={cn(
                     "text-sm font-medium leading-relaxed",
                     result.prediction === 'Violence' ? "text-accent/80" : "text-secondary"
                   )}>
                     {result.prediction === 'Violence' 
                       ? "Our sequence analysis engine has flagged abnormal behavioral patterns consistent with physical abuse." 
                       : "No violent activities or abnormal behaviors were detected in the analyzed footage."}
                   </p>
                </div>

                <div className="mt-10 pt-8 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Inference Score</span>
                    <span className="font-black text-white text-lg">{result.confidence.toFixed(1)}%</span>
                  </div>
                  <button 
                    onClick={reset}
                    className="w-full py-4 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all underline decoration-slate-800"
                  >
                    Analyze Another Feed
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
