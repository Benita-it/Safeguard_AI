import React from 'react';
import { ShieldAlert, User, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,#4c1d9533_0%,transparent_50%)]"></div>
      
      <div className="glass-card max-w-md w-full p-10 relative">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center neon-glow mb-6 rotate-3">
            <ShieldAlert className="text-secondary w-10 h-10 -rotate-3" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/40">Secure login for ElderGuard System</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/60 uppercase tracking-widest px-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-secondary transition-colors" />
              <input 
                type="email" 
                placeholder="admin@elderguard.ai"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-secondary/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-white/60 uppercase tracking-widest px-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-secondary transition-colors" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-secondary/50 focus:bg-white/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between py-2">
             <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded bg-white/5 border-white/10 text-secondary focus:ring-secondary/50" />
                <span className="text-sm text-white/40 group-hover:text-white/60 transition-colors">Remember Me</span>
             </label>
             <button type="button" className="text-sm text-secondary hover:text-white transition-colors">Forgot Password?</button>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-secondary text-bg-dark font-bold rounded-xl hover:neon-glow transition-all active:scale-95"
          >
            Authenticate
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-white/40">
          Don't have access? <Link to="/register" className="text-secondary font-bold hover:underline">Request Account</Link>
        </p>
      </div>
    </div>
  );
}
