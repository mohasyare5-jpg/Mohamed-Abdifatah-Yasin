
import React from 'react';
import { UserRole, User, SchoolSettings } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  ClipboardList, 
  DollarSign, 
  Sparkles, 
  MessageSquareText, 
  LogOut,
  Bell,
  CalendarDays,
  Clock,
  CheckSquare,
  BookOpen,
  User as UserIcon,
  ChevronRight,
  MessageCircle,
  Facebook,
  Send as TelegramIcon,
  Settings
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeRole: UserRole;
  activeView: string;
  setActiveView: (view: string) => void;
  onLogout: () => void;
  user: Partial<User>;
  onOpenAI?: () => void;
  schoolSettings: SchoolSettings;
}

const Layout: React.FC<LayoutProps> = ({ children, activeRole, activeView, setActiveView, onLogout, user, onOpenAI, schoolSettings }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT], icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', roles: [UserRole.ADMIN, UserRole.TEACHER], icon: CheckSquare },
    { id: 'subjects', label: 'Subjects', roles: [UserRole.ADMIN, UserRole.TEACHER], icon: BookOpen },
    { id: 'timetable', label: 'Timetable', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT], icon: Clock },
    { id: 'calendar', label: 'Calendar', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT], icon: CalendarDays },
    { id: 'students', label: 'Students', roles: [UserRole.ADMIN, UserRole.TEACHER], icon: Users },
    { id: 'teachers', label: 'Teachers', roles: [UserRole.ADMIN], icon: GraduationCap },
    { id: 'results', label: 'Results', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT], icon: ClipboardList },
    { id: 'fees', label: 'Finance', roles: [UserRole.ADMIN, UserRole.STUDENT, UserRole.PARENT], icon: DollarSign },
    { id: 'ai-tools', label: 'AI Module', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT], icon: Sparkles },
    { id: 'notifications', label: 'SMS Center', roles: [UserRole.ADMIN], icon: MessageSquareText },
    { id: 'settings', label: 'Settings', roles: [UserRole.ADMIN], icon: Settings },
    { id: 'profile', label: 'My Profile', roles: [UserRole.ADMIN], icon: UserIcon },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(activeRole));

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0F172A] text-white flex-shrink-0 hidden md:flex flex-col relative z-50 border-r border-white/5 animate-fade-in">
        <div className="p-8 pb-12">
          <div className="flex items-center space-x-3 group cursor-default transition-all duration-500">
            <div className="h-12 w-12 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/30 transition-all duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tighter leading-none group-hover:text-indigo-400 transition-colors">{schoolSettings.name.split(' ')[0]}</h1>
              <p className="text-[var(--brand-secondary)] text-[9px] uppercase font-black tracking-[0.2em] mt-1 opacity-70">
                {schoolSettings.location}
              </p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-6 space-y-1.5 overflow-y-auto no-scrollbar">
          {filteredItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center px-5 py-3.5 rounded-2xl transition-all duration-300 relative group overflow-hidden active-scale animate-slide-in-right stagger-${(idx % 5) + 1} ${
                  isActive 
                  ? 'bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white shadow-xl shadow-indigo-500/40 translate-x-2' 
                  : 'hover:bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 mr-3.5 transition-all duration-300 ${isActive ? 'scale-110' : 'opacity-60 group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-[5deg]'}`} />
                <span className={`text-sm font-bold tracking-tight ${isActive ? 'opacity-100' : 'opacity-80'}`}>{item.label}</span>
                {isActive && <ChevronRight className="h-4 w-4 ml-auto opacity-50 animate-pulse" />}
              </button>
            );
          })}

          {/* Social Connect Divider */}
          <div className="mt-8 pt-8 border-t border-white/5 px-4 opacity-0 animate-fade-in" style={{ animationDelay: '500ms' }}>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Connect with Us</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: MessageCircle, color: 'emerald', url: `https://wa.me/${schoolSettings.social.whatsapp.replace(/\D/g, '')}`, label: 'WA' },
                { icon: Facebook, color: 'blue', url: `https://${schoolSettings.social.facebook}`, label: 'FB' },
                { icon: TelegramIcon, color: 'sky', url: `https://${schoolSettings.social.telegram}`, label: 'TG' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className={`flex flex-col items-center p-3 rounded-2xl bg-white/5 hover:bg-${social.color}-500/10 hover:text-${social.color}-400 transition-all active-scale group`}
                >
                  <social.icon className="w-5 h-5 mb-1 group-hover:scale-125 transition-transform" />
                  <span className="text-[8px] font-black uppercase">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="m-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-sm opacity-0 animate-fade-in" style={{ animationDelay: '700ms' }}>
          <div className="flex items-center mb-6">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 overflow-hidden flex items-center justify-center shadow-inner group transition-all duration-500">
              {user.avatar ? (
                <img src={user.avatar} alt="User" className="h-full w-full object-cover" />
              ) : (
                <span className="text-lg font-black text-[var(--brand-secondary)] group-hover:scale-125 transition-transform">{user.name?.charAt(0)}</span>
              )}
            </div>
            <div className="ml-3.5 overflow-hidden">
              <p className="text-sm font-bold truncate leading-tight">{user.name}</p>
              <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mt-0.5 opacity-60">{activeRole}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center px-4 py-3 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-all duration-300 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-red-500/20 active-scale"
          >
            <LogOut className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] relative">
        {/* Header */}
        <header className="h-24 px-10 flex justify-between items-center shrink-0 z-40 animate-fade-in">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Shafici School System</span>
            <div className="flex items-center">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {menuItems.find(i => i.id === activeView)?.label || 'Overview'}
              </h2>
              <div className="ml-3 h-2 w-2 rounded-full bg-[var(--brand-primary)] shadow-[0_0_12px_var(--brand-primary)] animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center space-x-5">
            <button 
              onClick={onOpenAI}
              className="group relative flex items-center px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active-scale"
            >
              <Sparkles className="w-4 h-4 mr-2 transition-all duration-700 group-hover:rotate-180" />
              AI Assistant
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            
            <button className="relative p-3 text-slate-400 hover:text-indigo-600 transition-all duration-300 hover:bg-white rounded-2xl shadow-sm hover:shadow-md active-scale group">
              <Bell className="w-5 h-5 group-hover:animate-ring" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
            </button>

            <div className="h-10 w-px bg-slate-200 opacity-50"></div>
            
            <button 
              onClick={() => setActiveView('profile')}
              className="group flex items-center space-x-3 pl-2 pr-4 py-2 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 active-scale"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-100 overflow-hidden ring-2 ring-transparent group-hover:ring-[var(--brand-primary)]/20 transition-all duration-500 group-hover:rotate-[5deg]">
                {user.avatar ? (
                  <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-[var(--brand-primary)]">
                    <UserIcon className="w-5 h-5" />
                  </div>
                )}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-none mb-1">{user.name?.split(' ')[0]}</p>
                <p className="text-[10px] font-medium text-slate-400 leading-none">Settings</p>
              </div>
            </button>
          </div>
        </header>

        {/* Dynamic View Content */}
        <div className="flex-1 overflow-y-auto px-10 pb-10 scroll-smooth no-scrollbar">
          <div className="max-w-7xl mx-auto page-enter" key={activeView}>
             {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
