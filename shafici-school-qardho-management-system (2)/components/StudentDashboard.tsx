
import React from 'react';
import { Student, ExamResult, PaymentRecord } from '../types';
import { TrendingUp, Calendar, Wallet, BookOpen, DollarSign, MessageCircle, Facebook, Send as TelegramIcon, Info } from 'lucide-react';

interface StudentDashboardProps {
  student: Student;
  results: ExamResult[];
  payments: PaymentRecord[];
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, results, payments }) => {
  const studentResults = results.filter(r => r.studentId === student.studentId);
  const latestResult = studentResults.length > 0 ? studentResults[studentResults.length - 1] : null;
  const studentPayments = payments.filter(p => p.studentId === student.studentId);
  
  const calculateGPA = () => {
    if (!latestResult || latestResult.subjects.length === 0) return "0.00";
    const total = latestResult.subjects.reduce((acc, s) => acc + s.marks, 0);
    const count = latestResult.subjects.length;
    return (total / (count * 100) * 4).toFixed(2);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-[#0F172A] to-indigo-900 rounded-[3rem] p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div>
            <div className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-white/5 backdrop-blur-md">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              Student Portal Active
            </div>
            <h2 className="text-4xl font-black tracking-tighter mb-2">Ku soo dhawaada, {student.name}!</h2>
            <p className="text-indigo-200 font-medium opacity-80 mb-8">Shafici School Qardho • ID: {student.studentId}</p>
            
            <div className="flex flex-wrap gap-3">
              <a 
                href="https://wa.me/252630000000" 
                target="_blank" rel="noreferrer"
                className="flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all transform active:scale-95 shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
              <a 
                href="https://facebook.com/shaficiqardho" 
                target="_blank" rel="noreferrer"
                className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all transform active:scale-95 shadow-lg shadow-blue-500/20"
              >
                <Facebook className="w-5 h-5 mr-2" />
                Facebook
              </a>
              <a 
                href="https://t.me/shaficiqardho" 
                target="_blank" rel="noreferrer"
                className="flex items-center bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all transform active:scale-95 shadow-lg shadow-sky-500/20"
              >
                <TelegramIcon className="w-5 h-5 mr-2" />
                Telegram
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 min-w-[120px] text-center">
              <p className="text-[10px] text-indigo-300 uppercase font-black tracking-widest mb-1">Grade</p>
              <p className="text-3xl font-black">{student.grade}</p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 min-w-[120px] text-center">
              <p className="text-[10px] text-indigo-300 uppercase font-black tracking-widest mb-1">Attendance</p>
              <p className="text-3xl font-black">{student.attendance}%</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 -mr-20 -mt-20 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Card */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-gray-900 flex items-center tracking-tight">
                <TrendingUp className="w-6 h-6 mr-3 text-indigo-600" />
                Latest Performance
              </h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Academic Insights</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-indigo-600 tracking-tighter">
                {calculateGPA()}
              </span>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Current GPA</p>
            </div>
          </div>
          
          {latestResult ? (
            <div className="space-y-6">
              {latestResult.subjects.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                    <span className="text-gray-900">{s.name}</span>
                    <span>{s.marks} / {s.total}</span>
                  </div>
                  <div className="h-4 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-1">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 shadow-sm ${
                        s.marks >= 80 ? 'bg-emerald-500' : s.marks >= 50 ? 'bg-indigo-500' : 'bg-rose-500'
                      }`} 
                      style={{ width: `${(s.marks/s.total)*100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <div className="h-20 w-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 opacity-40">
                <BookOpen className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-sm text-gray-400 font-black uppercase tracking-widest">No results available yet.</p>
            </div>
          )}
        </div>

        {/* Finance Card */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-gray-900 flex items-center tracking-tight">
                <Wallet className="w-6 h-6 mr-3 text-indigo-600" />
                Financial Status
              </h3>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Payment Records</p>
            </div>
            <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
              student.feesStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
            }`}>
              {student.feesStatus}
            </span>
          </div>

          <div className="bg-gray-50/50 p-8 rounded-[2rem] mb-10 flex justify-between items-center border border-gray-100">
            <div>
              <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Monthly Tuition</p>
              <p className="text-3xl font-black text-gray-900 tracking-tighter">$45.00</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Last Payment</p>
              <p className="text-sm font-black text-gray-700">{student.lastPayment || 'None recorded'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Transaction History</p>
            {studentPayments.length > 0 ? (
              studentPayments.map(p => (
                <div key={p.id} className="flex justify-between items-center p-5 bg-white border border-gray-100 rounded-[1.5rem] hover:shadow-md transition-all group">
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center mr-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-900">{p.description}</p>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-0.5">{p.date}</p>
                    </div>
                  </div>
                  <span className="text-lg font-black text-gray-900 tracking-tighter">${p.amount}</span>
                </div>
              ))
            ) : (
              <div className="py-10 text-center text-xs text-gray-400 font-black uppercase tracking-[0.2em] opacity-30">
                No records found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
