
import React, { useState } from 'react';
import { UserRole } from '../types';
import { GraduationCap, User, ShieldCheck, Lock, ArrowRight, BookOpen } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole, identifier: string) => void;
  schoolName: string;
}

const Login: React.FC<LoginProps> = ({ onLogin, schoolName }) => {
  const [activeTab, setActiveTab] = useState<UserRole>(UserRole.STUDENT);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      let success = false;
      
      if (activeTab === UserRole.ADMIN) {
        if (identifier === 'admin@shafici.edu' && password === 'admin123') success = true;
      } else if (activeTab === UserRole.TEACHER) {
        if (identifier === 'hassan@shafici.edu' && password === 'teacher123') success = true;
      } else if (activeTab === UserRole.STUDENT) {
        if (identifier.startsWith('SSQ-2024-') && password === '1234') success = true;
      }

      if (success) {
        onLogin(activeTab, identifier);
      } else {
        setError('Xogta aad gelisay ma saxan (Invalid credentials).');
        setIsLoading(false);
      }
    }, 1000);
  };

  const tabs = [
    { id: UserRole.STUDENT, label: 'Arday/Waalid', icon: User, desc: 'Student Portal' },
    { id: UserRole.TEACHER, label: 'Macalin', icon: BookOpen, desc: 'Teacher Access' },
    { id: UserRole.ADMIN, label: 'Maamul', icon: ShieldCheck, desc: 'Admin Gateway' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[var(--brand-primary)] rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[var(--brand-secondary)] rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-[1100px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px] relative z-10 border border-white">
        <div className="md:w-1/2 bg-[#0F172A] p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="h-16 w-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-black tracking-tighter leading-none mb-4">
              {schoolName.split(' ')[0]} <br />
              <span className="text-[var(--brand-secondary)]">{schoolName.split(' ')[1] || 'School'}</span>
            </h1>
            <p className="text-indigo-200 font-medium text-lg max-w-sm">
              Ku soo dhawaada nidaamka maamulka dugsiga ee {schoolName}.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="h-10 w-10 bg-[var(--brand-primary)] rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold">Amaan ah (Secure)</p>
                <p className="text-xs text-indigo-300">Dhamaan xogtaadu waa mid qarsoodi ah.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Soo gal (Login)</h2>
            <p className="text-gray-500 font-medium">Dooro qaybta aad u socoto si aad u bilowdo.</p>
          </div>

          <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setError('');
                }}
                className={`flex-1 flex flex-col items-center py-3 rounded-xl transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-indigo-900 shadow-sm scale-100' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <tab.icon className={`w-5 h-5 mb-1 ${activeTab === tab.id ? 'text-[var(--brand-primary)]' : ''}`} />
                <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl text-sm font-bold animate-shake">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">
                {activeTab === UserRole.STUDENT ? 'Student ID' : 'Email Address'}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[var(--brand-primary)] transition-colors">
                  <User className="h-5 w-5" />
                </div>
                <input
                  required
                  type={activeTab === UserRole.STUDENT ? 'text' : 'email'}
                  placeholder={activeTab === UserRole.STUDENT ? 'e.g. SSQ-2024-001' : 'name@shafici.edu'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-[var(--brand-primary)] outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">
                {activeTab === UserRole.STUDENT ? 'PIN Code' : 'Password'}
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[var(--brand-primary)] transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-[var(--brand-primary)] outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[var(--brand-primary)] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-[var(--brand-accent)] active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70"
            >
              {isLoading ? (
                <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                <>Soo gal <ArrowRight className="ml-2 w-6 h-6" /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400 font-bold uppercase tracking-widest">
            {schoolName} © 2024
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
