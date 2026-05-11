import React from 'react';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Mail, 
  Shield, 
  Database, 
  Cpu, 
  Eye, 
  Lock,
  Globe,
  Save,
  Smartphone
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const sections = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'alerts', label: 'Alert Detection', icon: Eye },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security & Auth', icon: Lock },
  { id: 'storage', label: 'Cloud Storage', icon: Database },
];

export default function Settings() {
  const [activeSection, setActiveSection] = React.useState('general');

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div>
        <h2 className="text-4xl font-black tracking-tight text-white mb-2">
          System <span className="text-secondary">Configuration</span>
        </h2>
        <p className="text-slate-400 font-medium">Fine-tune the neural analysis engine and security protocols.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation */}
        <div className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group text-left",
                activeSection === section.id 
                  ? "glass-card border-secondary/20 bg-secondary/5 text-secondary" 
                  : "text-slate-500 hover:text-slate-100 hover:bg-white/[0.02]"
              )}
            >
              <section.icon className={cn("w-5 h-5", activeSection === section.id ? "text-secondary" : "text-slate-600 group-hover:text-slate-300")} />
              <span className="font-bold text-sm uppercase tracking-widest">{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-8">
          <div className="glass-card p-8 min-h-[500px] flex flex-col">
            {activeSection === 'general' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="border-b border-white/5 pb-6">
                  <h3 className="text-xl font-black text-white italic mb-1 uppercase tracking-tight">General Environment</h3>
                  <p className="text-xs text-slate-500 font-medium">Basic system identity and localization settings.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Facility Name</label>
                    <input 
                      type="text" 
                      defaultValue="Sunshine Care Home - Zone 01"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-secondary/50 focus:bg-white/10 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Primary Timezone</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-secondary/50 focus:bg-white/10 transition-all font-medium">
                      <option>UTC+05:30 (Chennai, Mumbai)</option>
                      <option>UTC+00:00 (London)</option>
                      <option>UTC-05:00 (New York)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-6 pt-6">
                   <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-2xl border border-white/5">
                      <div>
                        <p className="text-sm font-bold text-white">Debug Mode</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Include system logs in monitoring</p>
                      </div>
                      <div className="w-12 h-6 bg-secondary/20 rounded-full p-1 relative cursor-pointer border border-secondary/40">
                         <div className="w-4 h-4 bg-secondary rounded-full absolute right-1"></div>
                      </div>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-2xl border border-white/5">
                      <div>
                        <p className="text-sm font-bold text-white">Auto-Archive</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Move logs older than 30 days to cold storage</p>
                      </div>
                      <div className="w-12 h-6 bg-white/5 rounded-full p-1 relative cursor-pointer border border-white/10">
                         <div className="w-4 h-4 bg-slate-600 rounded-full absolute left-1"></div>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'alerts' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="border-b border-white/5 pb-6">
                  <h3 className="text-xl font-black text-white italic mb-1 uppercase tracking-tight">AI Detection Logic</h3>
                  <p className="text-xs text-slate-500 font-medium">Configure sensitivity and classification thresholds.</p>
                </div>

                <div className="space-y-10">
                   <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <div>
                          <label className="text-[10px] font-black text-slate-100 uppercase tracking-[0.2em] px-1">Violence Sensitivity</label>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">Minimum threshold for alert triggering</p>
                        </div>
                        <span className="text-xl font-black text-secondary italic">85%</span>
                      </div>
                      <input type="range" className="w-full transition-all accent-secondary h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer" />
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="glass-card p-6 bg-primary/5 hover:border-primary/20 transition-all border-primary/5 cursor-pointer">
                         <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-4 neon-border-purple">
                            <Cpu className="w-6 h-6" />
                         </div>
                         <h4 className="text-sm font-black text-white uppercase tracking-tight mb-2 italic">CNN Precision Filter</h4>
                         <p className="text-[10px] text-slate-500 font-bold uppercase leading-relaxed tracking-wider">Optimize frame extraction for complex lighting environments in corridors.</p>
                      </div>
                      <div className="glass-card p-6 bg-secondary/5 border-secondary/5 hover:border-secondary/20 transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.05)]">
                         <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary mb-4 neon-border-cyan">
                            <Eye className="w-6 h-6" />
                         </div>
                         <h4 className="text-sm font-black text-white uppercase tracking-tight mb-2 italic">Pose Estimation</h4>
                         <p className="text-[10px] text-slate-500 font-bold uppercase leading-relaxed tracking-wider">Enable advanced skeletal tracking for 98% accurate fall detection monitoring.</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'notifications' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="border-b border-white/5 pb-6">
                  <h3 className="text-xl font-black text-white italic mb-1 uppercase tracking-tight">Notification Gateways</h3>
                  <p className="text-xs text-slate-500 font-medium">Manage how alerts are delivered to your response team.</p>
                </div>

                <div className="space-y-6">
                   <div className="glass-card bg-white/[0.02] border-white/5 flex gap-6 p-6">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/40">
                         <Mail className="w-7 h-7" />
                      </div>
                      <div className="flex-1 space-y-4">
                         <div>
                            <h4 className="font-black text-white text-sm uppercase tracking-tight">Email Alerts (SMTP)</h4>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 italic">Deliver evidence snapshots via NodeMailer</p>
                         </div>
                         <div className="flex gap-4">
                            <input type="email" placeholder="security-ops@elderguard.ai" className="flex-1 bg-black/40 border border-white/5 rounded-xl py-2 px-4 text-xs font-mono outline-none focus:border-secondary/30 transition-all" />
                            <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10">Configure</button>
                         </div>
                      </div>
                   </div>

                   <div className="glass-card bg-white/[0.02] border-white/5 flex gap-6 p-6">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/40">
                         <Smartphone className="w-7 h-7" />
                      </div>
                      <div className="flex-1 space-y-4">
                         <div>
                            <h4 className="font-black text-white text-sm uppercase tracking-tight">SMS Integration (Twilio)</h4>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 italic">Instant mobile text alerts for critical threats</p>
                         </div>
                         <div className="flex gap-4">
                            <input type="text" placeholder="+1 (555) 000-0000" className="flex-1 bg-black/40 border border-white/5 rounded-xl py-2 px-4 text-xs font-mono outline-none focus:border-secondary/30 transition-all" />
                            <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10">Configure</button>
                         </div>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}

            <div className="mt-auto pt-10 flex justify-end gap-4 border-t border-white/5">
              <button className="px-8 py-3 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all">Discard Changes</button>
              <button className="px-8 py-3 rounded-xl bg-secondary text-bg-dark text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:neon-border-cyan active:scale-95 transition-all">
                <Save className="w-4 h-4" /> Commit Environment
              </button>
            </div>
          </div>
          
          <div className="glass-card bg-accent/5 border-accent/10 flex items-center justify-between py-4 group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                <Shield className="w-5 h-5 flex-shrink-0" />
              </div>
              <p className="text-xs font-bold text-accent italic uppercase tracking-wider">Critical Override Mode is currently DISABLED</p>
            </div>
            <button className="text-[10px] font-black text-accent uppercase tracking-widest underline decoration-accent/30 hover:decoration-accent transition-all px-4">Emergency Protocol</button>
          </div>
        </div>
      </div>
    </div>
  );
}
