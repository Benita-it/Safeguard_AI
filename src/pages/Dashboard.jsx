import React from 'react';
import { 
  Users, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Total Analyzed', value: '1,284', icon: Activity, color: 'text-secondary', trend: '+12%', isUp: true },
  { label: 'Abuse Detections', value: '12', icon: AlertTriangle, color: 'text-accent', trend: '-2%', isUp: false },
  { label: 'Safety Checks', value: '1,272', icon: CheckCircle, color: 'text-green-400', trend: '+8%', isUp: true },
  { label: 'Active Cameras', value: '4', icon: Users, color: 'text-primary', trend: 'Stable', isUp: true },
];

const data = [
  { name: 'Mon', violence: 2, safe: 140 },
  { name: 'Tue', violence: 0, safe: 156 },
  { name: 'Wed', violence: 4, safe: 132 },
  { name: 'Thu', violence: 1, safe: 167 },
  { name: 'Fri', violence: 3, safe: 145 },
  { name: 'Sat', violence: 5, safe: 120 },
  { name: 'Sun', violence: 2, safe: 110 },
];

const pieData = [
  { name: 'Safe', value: 92 },
  { name: 'Warning', value: 5 },
  { name: 'Critical', value: 3 },
];

const COLORS = ['#22D3EE', '#FBBF24', '#EF4444'];

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-white mb-2">
            Facility <span className="text-secondary">Intelligence</span>
          </h2>
          <p className="text-slate-400 font-medium">Real-time surveillance & predictive analytics dashboard.</p>
        </div>
        <div className="flex gap-2">
          <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Status: Secure</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass-card group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-primary/10 transition-colors duration-500" />
            <div className="flex justify-between items-start mb-6">
              <div className={cn("p-3 rounded-2xl bg-white/5 border border-white/5", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider",
                stat.isUp ? "bg-green-500/10 text-green-400" : "bg-accent/10 text-accent"
              )}>
                {stat.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-white">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card min-h-[450px]">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="font-black text-xl text-white">Detection Trends</h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">Weekly activity distribution</p>
            </div>
            <div className="flex gap-2">
               <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase hover:bg-white/10 transition-colors">7 Days</button>
               <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase text-slate-500 hover:text-white transition-colors">30 Days</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorViolence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#F43F5E" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#10101A', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', padding: '12px' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                cursor={{ stroke: '#ffffff10', strokeWidth: 1 }}
              />
              <Area 
                type="monotone" 
                dataKey="violence" 
                stroke="#F43F5E" 
                fillOpacity={1} 
                fill="url(#colorViolence)" 
                strokeWidth={4}
                animationDuration={2000}
              />
              <Area 
                type="monotone" 
                dataKey="safe" 
                stroke="#06B6D4" 
                fillOpacity={1} 
                fill="url(#colorSafe)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                animationDuration={2500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Chart */}
        <div className="glass-card min-h-[450px] flex flex-col">
          <h3 className="font-black text-xl mb-1 text-white">Risk Matrix</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-10">Threat classification</p>
          
          <div className="flex-1 flex flex-col justify-center items-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]} 
                      style={{ filter: `drop-shadow(0 0 10px ${COLORS[index]}44)` }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            <div className="w-full space-y-4 mt-8">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i], boxShadow: `0 0 10px ${COLORS[i]}88` }}></div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.name}</span>
                  </div>
                  <span className="font-black text-white text-sm">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/5">
             <button className="w-full py-3 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all">Download Report</button>
          </div>
        </div>
      </div>
    </div>
  );
}
