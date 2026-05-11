import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Video, 
  Upload, 
  History, 
  Settings, 
  ShieldAlert,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Video, label: 'Live Monitor', path: '/live' },
  { icon: Upload, label: 'Upload Feed', path: '/upload' },
  { icon: History, label: 'Incident Logs', path: '/logs' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-72 glass-card rounded-none h-screen border-r border-white/5 flex flex-col fixed left-0 top-0 z-50 text-slate-100 uppercase">
      <div className="p-8 flex items-center gap-3">
        <div className="w-11 h-11 bg-primary-dark rounded-xl flex items-center justify-center neon-border-purple">
          <ShieldAlert className="text-secondary-light w-6 h-6" />
        </div>
        <div>
          <h1 className="font-black text-xl tracking-tighter leading-none">
            ELDER<span className="text-secondary">GUARD</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mt-1">Vision AI System</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-500 group",
              isActive 
                ? "bg-white/5 text-secondary border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" 
                : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.02]"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn("w-5 h-5 transition-colors duration-500", isActive ? "text-secondary" : "text-slate-500 group-hover:text-slate-300")} />
                <span className="font-semibold text-sm tracking-wide">{item.label}</span>
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full ml-auto transition-all duration-500",
                  isActive ? "bg-secondary shadow-[0_0_10px_rgba(34,211,238,0.5)]" : "opacity-0"
                )} />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="glass-card mb-6 p-4 rounded-2xl bg-primary/5 border-primary/10">
          <p className="text-[10px] font-bold text-primary mb-1 uppercase tracking-widest">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold text-white/80">Active & Securing</span>
          </div>
        </div>
        <button className="flex items-center gap-4 px-4 py-3 rounded-xl w-full text-slate-500 hover:bg-accent/10 hover:text-accent transition-all duration-300 group">
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
