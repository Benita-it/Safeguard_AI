import React, { useRef, useEffect, useState } from 'react';
import { Camera, ShieldAlert, Cpu, Activity, Play, Square, Volume2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function LiveMonitor() {
  const videoRef = useRef(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [prediction, setPrediction] = useState({ label: 'Safe', confidence: 99.8 });
  const [logs, setLogs] = useState([]);
  const [detectionAlert, setDetectionAlert] = useState(null);
  const [cameraError, setCameraError] = useState('');

  // Audio for alert
  const sirenAudio = useRef(null);

  useEffect(() => {
    sirenAudio.current = new Audio('https://assets.mixkit.co/active_storage/sfx/1005/1005-preview.mp3');
  }, []);

  // Cleanup camera on component unmount
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    setCameraError('');
    setIsStartingCamera(true);

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera access is available only in supported browsers on localhost or HTTPS.');
      }

      stopCamera();

      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: false
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsMonitoring(true);
        console.log("Camera started successfully");
      }
    } catch (err) {
      console.error("Camera error:", err);
      stopCamera();
      
      let errorMsg = "Failed to access camera. ";
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        errorMsg += "Camera permission was denied. Please allow camera access in browser settings.";
      } else if (err.name === 'NotFoundError') {
        errorMsg += "No camera device found. Please check your hardware.";
      } else if (err.name === 'NotReadableError') {
        errorMsg += "Camera is already in use. Close other apps using the camera.";
      } else {
        errorMsg += err.message || "Please check permissions and try again.";
      }
      
      setCameraError(errorMsg);
      window.alert(errorMsg);
      setIsMonitoring(false);
    } finally {
      setIsStartingCamera(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => {
        track.stop();
        console.log("Stopped track:", track.kind);
      });
      videoRef.current.srcObject = null;
      setIsMonitoring(false);
      console.log("Camera stopped");
    }
  };

  // Simulation logic
  useEffect(() => {
    let interval;
    if (isMonitoring) {
      interval = setInterval(() => {
        // Mock prediction logic
        const rand = Math.random();
        const isViolence = rand > 0.95;
        
        const newPred = {
          label: isViolence ? 'Violence' : 'Safe',
          confidence: isViolence ? (85 + Math.random() * 14).toFixed(1) : (98 + Math.random() * 1.9).toFixed(1),
          timestamp: new Date().toLocaleTimeString(),
        };

        setPrediction(newPred);

        if (isViolence) {
          triggerAlert(newPred);
        }
        
        setLogs(prev => [newPred, ...prev].slice(0, 5));
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isMonitoring]);

  const triggerAlert = (pred) => {
    setDetectionAlert(pred);
    if (sirenAudio.current) {
      sirenAudio.current.play().catch(e => console.log("Audio play failed"));
    }
    
    // Auto clear alert after 5s
    setTimeout(() => {
      setDetectionAlert(null);
    }, 5000);
  };

  return (
    <div className="space-y-6 relative">
      <AnimatePresence>
        {detectionAlert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-accent/10 backdrop-blur-3xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card border-accent bg-accent/20 max-w-md w-full p-10 text-center relative alert-pulse neon-border-red"
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-accent rounded-full flex items-center justify-center shadow-[0_0_30px_#F43F5E]">
                <AlertCircle className="w-12 h-12 text-white animate-bounce" />
              </div>
              <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter mt-4">Security Breach</h2>
              <p className="text-white/90 text-lg font-bold">Violence Detected - Zone 01</p>
              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="py-2 px-6 bg-white/10 rounded-full border border-white/20 font-mono text-sm">
                  Probability Index: <span className="text-accent font-black">{detectionAlert.confidence}%</span>
                </div>
                <button 
                  onClick={() => setDetectionAlert(null)}
                  className="px-8 py-3 bg-white text-bg-dark font-black rounded-xl uppercase tracking-widest text-xs hover:bg-slate-200 transition-colors"
                >
                  Acknowledge & Dismiss
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-white mb-2 flex items-center gap-4 tracking-tight">
            Live <span className="text-secondary">Surveillance</span>
          </h2>
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-2 h-2 rounded-full",
              isMonitoring ? "bg-secondary animate-pulse shadow-[0_0_10px_#06B6D4]" : "bg-white/20"
            )}></div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              {isMonitoring ? "System Online — Neural Analysis Active" : "Standby Mode — Signal Ready"}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          {!isMonitoring ? (
            <button 
              onClick={startCamera}
              disabled={isStartingCamera}
              className="px-8 py-4 bg-secondary text-bg-dark font-black rounded-2xl flex items-center gap-3 hover:neon-border-cyan transition-all uppercase tracking-widest text-xs active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4 fill-current" /> {isStartingCamera ? 'Opening Camera...' : 'Initialize Feed'}
            </button>
          ) : (
            <button 
              onClick={stopCamera}
              className="px-8 py-4 bg-accent text-white font-black rounded-2xl flex items-center gap-3 hover:shadow-[0_0_20px_#F43F5E] transition-all uppercase tracking-widest text-xs active:scale-95"
            >
              <Square className="w-4 h-4 fill-current" /> Terminate Feed
            </button>
          )}
          {cameraError && (
            <p className="max-w-md text-right text-xs font-semibold text-accent/90">
              {cameraError}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Camera Feed */}
        <div className="lg:col-span-3 space-y-6">
          <div className="relative aspect-video rounded-[2.5rem] overflow-hidden glass border-white/5 bg-black/90 group shadow-2xl">
            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
            
            <video 
              ref={videoRef} 
              autoPlay 
              muted 
              playsInline
              className="w-full h-full object-cover"
            />
            
            {!isMonitoring && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg-dark/80 backdrop-blur-md">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center animate-[spin_10s_linear_infinite] mb-6">
                   <Camera className="w-10 h-10 text-white/20" />
                </div>
                <p className="text-white/20 font-black tracking-[0.5em] uppercase text-[10px]">No Signal Detected</p>
              </div>
            )}

            {/* Corner Borders */}
            <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-white/20 pointer-events-none"></div>
            <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-white/20 pointer-events-none"></div>
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-white/20 pointer-events-none"></div>
            <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-white/20 pointer-events-none"></div>

            {/* Overlays */}
            <div className="absolute top-8 left-10 flex flex-col gap-3">
              <div className="px-4 py-2 glass rounded-xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent animate-ping shadow-[0_0_8px_#F43F5E]"></div>
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Live REC</span>
              </div>
              <div className="glass px-4 py-2 rounded-xl text-[10px] font-mono text-white/40 tracking-wider">
                UID: EG_V_0921
              </div>
            </div>

            <div className="absolute top-8 right-10">
               <div className="glass px-4 py-2 rounded-xl font-mono text-[10px] text-white/40 tracking-tighter">
                  {new Date().toISOString()}
               </div>
            </div>

            <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between">
              <div className="glass-card p-5 rounded-3xl flex items-center gap-5 border-l-4 border-secondary max-w-[280px]">
                <div className="bg-secondary/10 p-3 rounded-2xl flex items-center justify-center neon-border-cyan">
                  <Cpu className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">AI Classification</p>
                  <p className={cn(
                    "text-xl font-black leading-none",
                    prediction.label === 'Violence' ? "text-accent" : "text-secondary"
                  )}>
                    {prediction.label} <span className="opacity-50 text-sm ml-1">{prediction.confidence}%</span>
                  </p>
                </div>
              </div>

              <div className="glass p-5 rounded-3xl flex items-center gap-5">
                <Volume2 className="text-white/40 w-5 h-5" />
                <div className="flex gap-1.5 items-end h-8">
                   {[...Array(8)].map((_, i) => (
                     <motion.div 
                        key={i} 
                        animate={{ height: isMonitoring ? [6, 24, 12, 32, 10, 20, 8, 16][i] : 6 }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.08 }}
                        className="w-1 bg-secondary rounded-full opacity-60"
                     />
                   ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             <div className="glass-card p-4 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-secondary/10 text-secondary">
                   <Activity className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Frames Processed</p>
                   <p className="text-xl font-bold">48,291</p>
                </div>
             </div>
             <div className="glass-card p-4 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                   <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Threat Level</p>
                   <p className="text-xl font-bold text-green-400">Low</p>
                </div>
             </div>
             <div className="glass-card p-4 flex items-center gap-4 bg-accent/5 border-accent/10">
                <div className="p-3 rounded-xl bg-accent/10 text-accent">
                   <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Detection Count</p>
                   <p className="text-xl font-bold">12 Incidents</p>
                </div>
             </div>
          </div>
        </div>

        {/* Real-time Log */}
        <div className="glass-card flex flex-col">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-secondary" /> Analysis Timeline
          </h3>
          <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] pr-2">
            {logs.map((log, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "p-3 rounded-xl border flex flex-col gap-1",
                  log.label === 'Violence' 
                    ? "bg-accent/10 border-accent/20 text-accent" 
                    : "bg-white/5 border-white/10 text-white/60"
                )}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs uppercase">{log.label}</span>
                  <span className="text-[10px] opacity-60 font-mono">{log.timestamp}</span>
                </div>
                <div className="text-xs font-mono">Confidence: {log.confidence}%</div>
              </motion.div>
            ))}
            {logs.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-white/20 italic text-sm text-center">
                <Activity className="w-12 h-12 mb-2 opacity-10" />
                Waiting for analysis...
              </div>
            )}
          </div>
          
          <button className="mt-8 w-full py-3 border border-white/10 rounded-xl text-xs font-bold text-white/40 hover:bg-white/5 transition-colors">
            View Full History
          </button>
        </div>
      </div>
    </div>
  );
}
