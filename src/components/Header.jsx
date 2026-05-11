import React from 'react';
import { Bell, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 glass-card rounded-none border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-40 backdrop-blur-md bg-bg-dark/80 ml-72">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-secondary transition-colors" />
          <input 
            type="text" 
            placeholder="Search activity logs..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 outline-none focus:border-secondary/50 focus:bg-white/10 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-white/60 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-white/10"></div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Benita</p>
            <p className="text-[10px] text-white/40 uppercase tracking-widest">Administrator</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:border-secondary transition-colors">
            <User className="w-5 h-5 text-secondary" />
          </div>
        </div>
      </div>
    </header>
  );
}
