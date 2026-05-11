import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  AlertTriangle, 
  Info, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const logs = [
  { id: 1, type: 'Violence', location: 'Section B - Main Hall', timestamp: '2024-05-11 14:24:12', confidence: 96.4, status: 'Alerted', priority: 'High' },
  { id: 2, type: 'Safe', location: 'Section A - Dining Area', timestamp: '2024-05-11 14:18:55', confidence: 99.8, status: 'Logged', priority: 'Low' },
  { id: 3, type: 'Violence', location: 'Entry Corridor 2', timestamp: '2024-05-11 13:45:02', confidence: 88.2, status: 'Resolved', priority: 'Medium' },
  { id: 4, type: 'Safe', location: 'Staff Room', timestamp: '2024-05-11 13:12:10', confidence: 99.9, status: 'Logged', priority: 'Low' },
  { id: 5, type: 'Possible Abuse', location: 'Room 304', timestamp: '2024-05-11 12:55:33', confidence: 72.1, status: 'Staff Verification', priority: 'Medium' },
  { id: 6, type: 'Safe', location: 'Garden Area', timestamp: '2024-05-11 12:30:11', confidence: 99.7, status: 'Logged', priority: 'Low' },
];

export default function Logs() {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-white mb-2">
            Incident <span className="text-secondary">Archives</span>
          </h2>
          <p className="text-slate-400 font-medium">Historical forensic data and behavioral pattern registry.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-xs font-black uppercase tracking-widest text-slate-300">
            <Filter className="w-4 h-4" /> Advanced Filter
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-secondary text-bg-dark rounded-xl hover:neon-border-cyan active:scale-95 transition-all text-xs font-black uppercase tracking-widest">
            <Download className="w-4 h-4" /> Export Ledger
          </button>
        </div>
      </div>

      <div className="glass-card p-0 overflow-hidden border-white/5 bg-black/20">
        <div className="p-8 border-b border-white/5 flex items-center gap-6">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-secondary transition-colors" />
            <input 
              type="text" 
              placeholder="Search by ID, location or outcome code..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 outline-none focus:border-secondary/30 focus:bg-white/10 transition-all text-sm font-medium"
            />
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Auto-Update: ON</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-black border-b border-white/5">
                <th className="px-8 py-5">Incident Signature</th>
                <th className="px-8 py-5">Classification</th>
                <th className="px-8 py-5">Clarity Index</th>
                <th className="px-8 py-5">Threat Level</th>
                <th className="px-8 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log.id} className="group hover:bg-white/[0.03] transition-all duration-300">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{log.location}</span>
                      <span className="text-[10px] text-white/30 font-mono tracking-tighter italic">{log.timestamp}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                      log.status === 'Alerted' ? "bg-accent/20 text-accent border border-accent/20 neon-border-red" :
                      log.status === 'Resolved' ? "bg-green-500/20 text-green-400 border border-green-500/20" :
                      "bg-white/5 text-slate-400 border border-white/10"
                    )}>
                      {log.status === 'Alerted' ? log.type : log.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                       <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden w-20">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${log.confidence}%` }}
                            transition={{ duration: 1, delay: log.id * 0.1 }}
                            className={cn(
                              "h-full rounded-full", 
                              log.confidence > 90 ? "bg-secondary shadow-[0_0_10px_#06B6D4]" : 
                              log.confidence > 80 ? "bg-indigo-500" : "bg-accent shadow-[0_0_10px_#F43F5E]"
                            )} 
                          />
                       </div>
                       <span className="font-black text-white text-xs tabular-nums">{log.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          log.priority === 'High' ? "bg-accent shadow-[0_0_8px_#F43F5E]" : 
                          log.priority === 'Medium' ? "bg-indigo-400" : "bg-green-500"
                        )}></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{log.priority}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-3">
                        <button className="p-3 bg-white/5 border border-white/5 rounded-xl transition-all text-slate-500 hover:text-secondary hover:bg-secondary/10 hover:border-secondary/20">
                           <Info className="w-4 h-4" />
                        </button>
                        <button className="p-3 bg-white/5 border border-white/5 rounded-xl transition-all text-slate-500 hover:text-white hover:bg-white/10">
                           <ExternalLink className="w-4 h-4" />
                        </button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-8 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Showing <span className="text-white">06</span> of <span className="text-white">1,284</span> Signatures</p>
          <div className="flex gap-3">
             <button className="p-3 bg-white/5 border border-white/5 rounded-xl opacity-30 cursor-not-allowed"><ChevronLeft className="w-4 h-4 text-white" /></button>
             <button className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all"><ChevronRight className="w-4 h-4 text-white" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
