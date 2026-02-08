
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Student, Teacher, PaymentRecord } from '../types';
import { Users, GraduationCap, DollarSign, TrendingUp, Calendar, AlertCircle, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  students: Student[];
  teachers: Teacher[];
  payments: PaymentRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ students, teachers, payments }) => {
  const totalRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
  
  const gradeDistribution = [1, 2, 3, 4, 5, 6, 7, 8].map(g => ({
    grade: `G${g}`,
    count: students.filter(s => s.grade === g).length
  }));

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, color: 'indigo', change: '+12.5%', isUp: true },
    { label: 'Teachers', value: teachers.length, icon: GraduationCap, color: 'sky', change: 'Stable', isUp: true },
    { label: 'Revenue (USD)', value: `$${totalRevenue.toFixed(0)}`, icon: DollarSign, color: 'emerald', change: '+5.2%', isUp: true },
    { label: 'Avg Attendance', value: '94%', icon: AlertCircle, color: 'rose', change: '-1.4%', isUp: false },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-slide-up">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tighter leading-none">Welcome back!</h2>
          <p className="text-slate-400 font-medium mt-3 text-lg">Here's what's happening at the school today.</p>
        </div>
        <div className="bg-white/70 backdrop-blur-md px-6 py-4 rounded-[2rem] shadow-sm border border-white/50 flex items-center space-x-4 animate-scale-in">
          <div className="h-11 w-11 bg-indigo-50 rounded-2xl flex items-center justify-center shadow-inner">
             <Calendar className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Today's Date</p>
            <span className="text-sm font-bold text-slate-700">{new Date().toDateString()}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const colorStyles: Record<string, string> = {
            indigo: 'from-indigo-600 to-indigo-500 shadow-indigo-200',
            sky: 'from-sky-500 to-sky-400 shadow-sky-200',
            emerald: 'from-emerald-600 to-emerald-500 shadow-emerald-200',
            rose: 'from-rose-600 to-rose-500 shadow-rose-200'
          };
          return (
            <div 
              key={stat.label} 
              className={`bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-slide-up stagger-${(idx % 5) + 1} group cursor-default`}
            >
              <div className="flex items-center justify-between mb-8">
                <div className={`h-14 w-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${colorStyles[stat.color]} text-white shadow-lg transform transition-all duration-500 group-hover:rotate-12 group-hover:scale-110`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className={`flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${stat.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {stat.change}
                  <ArrowUpRight className={`w-3 h-3 ml-1 ${!stat.isUp && 'rotate-90'}`} />
                </div>
              </div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1 opacity-70">{stat.label}</p>
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm animate-slide-up stagger-3">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h4 className="text-xl font-black text-slate-900 flex items-center tracking-tight">
                <TrendingUp className="w-6 h-6 mr-3 text-indigo-500" />
                Student Distribution
              </h4>
              <p className="text-sm text-slate-400 font-medium mt-1">Breakdown of students across all grades</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity={1}/>
                    <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="grade" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} 
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc', radius: 12 }} 
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                    padding: '16px',
                    fontFamily: 'var(--brand-font)',
                    fontWeight: 800
                  }}
                />
                <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={32} fill="url(#barGradient)">
                   {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fillOpacity={1 - (index * 0.05)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm animate-slide-up stagger-4">
          <h4 className="text-xl font-black text-slate-900 mb-2 tracking-tight">Fee Collection</h4>
          <p className="text-sm text-slate-400 font-medium mb-10">Monthly revenue status</p>
          <div className="flex flex-col items-center justify-center">
            <div className="h-64 w-full relative group">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Paid', value: students.filter(s => s.feesStatus === 'Paid').length },
                      { name: 'Partial', value: students.filter(s => s.feesStatus === 'Partial').length },
                      { name: 'Unpaid', value: students.filter(s => s.feesStatus === 'Unpaid').length },
                    ]}
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={10}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={8}
                    animationBegin={400}
                    animationDuration={1500}
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#f43f5e" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-transform duration-500 group-hover:scale-110">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</span>
                <span className="text-3xl font-black text-slate-900">{students.length}</span>
              </div>
            </div>
            
            <div className="w-full mt-10 space-y-4">
              {[
                { label: 'Paid', count: students.filter(s => s.feesStatus === 'Paid').length, color: 'bg-emerald-500' },
                { label: 'Partial', count: students.filter(s => s.feesStatus === 'Partial').length, color: 'bg-amber-500' },
                { label: 'Unpaid', count: students.filter(s => s.feesStatus === 'Unpaid').length, color: 'bg-rose-500' }
              ].map((item, i) => (
                <div key={item.label} className={`flex items-center justify-between p-3.5 rounded-2xl hover:bg-slate-50 transition-all animate-fade-in stagger-${i + 1}`}>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 ${item.color} rounded-full mr-3 shadow-sm shadow-black/10`}></div>
                    <span className="text-xs font-bold text-slate-600">{item.label}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
