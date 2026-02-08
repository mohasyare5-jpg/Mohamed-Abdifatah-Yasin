
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StudentDashboard from './components/StudentDashboard';
import StudentList from './components/StudentList';
import TeacherList from './components/TeacherList';
import ResultsList from './components/ResultsList';
import FinanceModule from './components/FinanceModule';
import AITools from './components/AITools';
import AIChatbot from './components/AIChatbot';
import Login from './components/Login';
import AttendanceModule from './components/AttendanceModule';
import CalendarModule from './components/CalendarModule';
import TimetableModule from './components/TimetableModule';
import SubjectModule from './components/SubjectModule';
import AdminProfile from './components/AdminProfile';
import NotificationModule from './components/NotificationModule';
import SettingsModule from './components/SettingsModule';
import { UserRole, Student, Teacher, ExamResult, PaymentRecord, SMSLog, Grade, AttendanceRecord, CalendarEvent, TimetableEntry, Subject, User, SavedAIContent, AppTheme, SchoolSettings } from './types';
import { INITIAL_STUDENTS, INITIAL_TEACHERS, INITIAL_EXAMS, INITIAL_PAYMENTS, INITIAL_SMS, INITIAL_ATTENDANCE, INITIAL_CALENDAR, INITIAL_TIMETABLE, INITIAL_SUBJECTS } from './store/mockData';

const DEFAULT_THEME: AppTheme = { id: 'indigo', name: 'Shafici Indigo', primary: '#4f46e5', secondary: '#818cf8', accent: '#6366f1' };

const DEFAULT_SCHOOL: SchoolSettings = {
  name: 'Shafici School Qardho',
  location: 'Qardho, Bari',
  motto: 'Bilowga Guusha iyo Horumarka',
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  social: {
    whatsapp: '252-63-4445566',
    facebook: 'facebook.com/shaficiqardho',
    telegram: 't.me/shaficiqardho'
  }
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.STUDENT);
  const [activeView, setActiveView] = useState('dashboard');
  const [loggedInUserId, setLoggedInUserId] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  // Customization State
  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = localStorage.getItem('shafici_theme');
    return saved ? JSON.parse(saved) : DEFAULT_THEME;
  });
  
  const [schoolSettings, setSchoolSettings] = useState<SchoolSettings>(() => {
    const saved = localStorage.getItem('shafici_school');
    return saved ? JSON.parse(saved) : DEFAULT_SCHOOL;
  });

  // Business State
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [results, setResults] = useState<ExamResult[]>(INITIAL_EXAMS);
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [smsLogs, setSmsLogs] = useState<SMSLog[]>(INITIAL_SMS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [calendar, setCalendar] = useState<CalendarEvent[]>(INITIAL_CALENDAR);
  const [timetable, setTimetable] = useState<TimetableEntry[]>(INITIAL_TIMETABLE);
  const [aiArchive, setAiArchive] = useState<SavedAIContent[]>([]);

  // Theme and Font variable injection
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', theme.primary);
    root.style.setProperty('--brand-secondary', theme.secondary);
    root.style.setProperty('--brand-accent', theme.accent);
    root.style.setProperty('--brand-font', schoolSettings.fontFamily);
    localStorage.setItem('shafici_theme', JSON.stringify(theme));
  }, [theme, schoolSettings.fontFamily]);

  // School settings persistence
  useEffect(() => {
    localStorage.setItem('shafici_school', JSON.stringify(schoolSettings));
  }, [schoolSettings]);

  const [adminProfile, setAdminProfile] = useState<User>({
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@shafici.edu',
    role: UserRole.ADMIN,
    phone: '252-63-4445566',
    location: 'Qardho, Bari',
    address: 'Block A, School Road'
  });

  const currentUser = useMemo(() => {
    if (activeRole === UserRole.STUDENT || activeRole === UserRole.PARENT) {
      return students.find(s => s.studentId === loggedInUserId) || students[0];
    }
    if (activeRole === UserRole.TEACHER) {
      return teachers.find(t => t.email === loggedInUserId) || teachers[0];
    }
    if (activeRole === UserRole.ADMIN) {
      return adminProfile;
    }
    return { name: 'User', role: activeRole };
  }, [students, teachers, activeRole, loggedInUserId, adminProfile]);

  const handleLogin = (role: UserRole, identifier: string) => {
    setActiveRole(role);
    setLoggedInUserId(identifier);
    setIsLoggedIn(true);
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUserId('');
    setActiveView('dashboard');
  };

  const sendNotification = (to: string, message: string, type: SMSLog['type']) => {
    const newLog: SMSLog = {
      id: `sms-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      to,
      message,
      timestamp: new Date().toLocaleString(),
      type
    };
    setSmsLogs(prev => [newLog, ...prev]);
  };

  const handleAddStudent = (newStudent: Omit<Student, 'id' | 'studentId' | 'attendance' | 'feesStatus'>) => {
    const id = (students.length + 1).toString();
    const studentId = `SSQ-2024-${id.padStart(3, '0')}`;
    const fullStudent: Student = {
      ...newStudent,
      id,
      studentId,
      attendance: 100,
      feesStatus: 'Unpaid'
    };
    setStudents(prev => [...prev, fullStudent]);
  };

  const handleUpdateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleAddSubject = (newSubject: Omit<Subject, 'id'>) => {
    const id = `sub${subjects.length + 1}-${Date.now()}`;
    setSubjects(prev => [...prev, { ...newSubject, id }]);
  };

  const handleUpdateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  const handleAddTeacher = (newTeacher: Omit<Teacher, 'id'>) => {
    const id = `t${teachers.length + 1}`;
    setTeachers(prev => [...prev, { ...newTeacher, id }]);
  };

  const handleAddResult = (newResult: Omit<ExamResult, 'id'>) => {
    const id = `e${results.length + 1}-${Date.now()}`;
    setResults(prev => [...prev, { ...newResult, id }]);
  };

  const handleUpdateResult = (id: string, updates: Partial<ExamResult>) => {
    setResults(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const handleDeleteResult = (id: string) => {
    if (confirm('Ma hubaal ayaad tahay inaad tirtirto natiijadan?')) {
      setResults(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleSaveAIContent = (content: Omit<SavedAIContent, 'id' | 'createdAt' | 'createdBy'>) => {
    const newEntry: SavedAIContent = {
      ...content,
      id: `ai-${Date.now()}`,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.name || 'User'
    };
    setAiArchive(prev => [newEntry, ...prev]);
    alert('Natiijada waxaa lagu keydiyay Archive-ka Dugsiga!');
  };

  const handleUpdateAIContent = (id: string, updates: Partial<SavedAIContent>) => {
    setAiArchive(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleDeleteAIContent = (id: string) => {
    if (confirm('Ma hubaal ayaad tahay inaad tirtirto document-kan AI-ga ah?')) {
      setAiArchive(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleProcessPayment = (newPayment: Omit<PaymentRecord, 'id'>) => {
    const id = `p${payments.length + 1}-${Date.now()}`;
    setPayments(prev => [...prev, { ...newPayment, id }]);
    
    setStudents(prev => prev.map(s => 
      s.studentId === newPayment.studentId 
      ? { ...s, feesStatus: 'Paid', lastPayment: newPayment.date } 
      : s
    ));
  };

  const handleUpdatePayment = (id: string, updates: Partial<PaymentRecord>) => {
    setPayments(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const handleDeletePayment = (id: string) => {
    if (confirm('Ma hubaal ayaad tahay inaad tirtirto diiwaankan lacag-bixinta?')) {
      setPayments(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSaveAttendance = (newRecords: Omit<AttendanceRecord, 'id'>[]) => {
    setAttendance(prev => {
      const filtered = prev.filter(old => 
        !newRecords.some(novel => novel.studentId === old.studentId && novel.date === old.date)
      );
      const recordsWithId = newRecords.map(r => ({ ...r, id: `att-${Date.now()}-${r.studentId}` }));
      return [...filtered, ...recordsWithId];
    });
  };

  const handleDeleteAttendanceRecord = (studentId: string, date: string) => {
    setAttendance(prev => prev.filter(r => !(r.studentId === studentId && r.date === date)));
  };

  const handleAddCalendarEvent = (newEvent: Omit<CalendarEvent, 'id'>) => {
    const id = `cal-${Date.now()}`;
    setCalendar(prev => [...prev, { ...newEvent, id }]);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Ma hubaal ayaad tahay inaad tirtirto ardaygan?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleUpdateAdminProfile = (updates: Partial<User>) => {
    setAdminProfile(prev => ({ ...prev, ...updates }));
  };

  const handleAbsentAlert = (student: Student) => {
    const msg = `Ogaysiis: Arday ${student.name} maanta dugsiga ma iman. Fadlan nala soo xidhiidh. Mahadsanid, ${schoolSettings.name}.`;
    sendNotification(student.parentPhone, msg, 'Attendance');
    alert(`Digniin SMS ah loo diray waalidka ${student.name}`);
  };

  const handleResultSms = (student: Student, result: ExamResult) => {
    const totalMarks = result.subjects.reduce((a, b) => a + b.marks, 0);
    const maxPossible = result.subjects.reduce((a, b) => a + b.total, 0);
    const percentage = Math.round((totalMarks / maxPossible) * 100);
    const msg = `Hambalyo! Natiijada ${result.examType} ee arday ${student.name} waa diyaar. Celceliska waa ${percentage}%.`;
    sendNotification(student.parentPhone, msg, 'Result');
    alert(`Natiijada SMS ahaan ayaa loogu diray waalidka ${student.name}`);
  };

  const isStudentOrParent = activeRole === UserRole.STUDENT || activeRole === UserRole.PARENT;
  const isTeacher = activeRole === UserRole.TEACHER;
  const isAdmin = activeRole === UserRole.ADMIN;

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} schoolName={schoolSettings.name} />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return isStudentOrParent ? 
          <StudentDashboard student={currentUser as Student} results={results} payments={payments} schoolSettings={schoolSettings} /> :
          <Dashboard students={students} teachers={teachers} payments={payments} />;
      
      case 'attendance':
        return (
          <AttendanceModule 
            students={students} 
            attendanceRecords={attendance} 
            onSaveAttendance={handleSaveAttendance} 
            onDeleteRecord={handleDeleteAttendanceRecord}
          />
        );
      
      case 'subjects':
        return <SubjectModule 
          subjects={subjects} 
          onAddSubject={handleAddSubject}
          onUpdateSubject={handleUpdateSubject}
          onDeleteSubject={handleDeleteSubject}
        />;

      case 'timetable':
        const studentGrade = isStudentOrParent ? (currentUser as Student).grade : undefined;
        const teacherId = isTeacher ? (currentUser as Teacher).id : undefined;
        return <TimetableModule entries={timetable} teachers={teachers} activeGrade={studentGrade} activeTeacherId={teacherId} />;
      
      case 'calendar':
        return <CalendarModule events={calendar} isAdmin={isAdmin} onAddEvent={handleAddCalendarEvent} />;

      case 'students':
        return <StudentList 
          students={students} 
          onAbsentAlert={handleAbsentAlert} 
          onAddStudent={handleAddStudent}
          onUpdateStudent={handleUpdateStudent}
          onDeleteStudent={handleDeleteStudent}
          schoolSettings={schoolSettings}
        />;
      case 'teachers':
        return <TeacherList teachers={teachers} onAddTeacher={handleAddTeacher} schoolSettings={schoolSettings} />;
      case 'results':
        const filteredResults = isStudentOrParent ? results.filter(r => r.studentId === loggedInUserId) : results;
        return <ResultsList 
          results={filteredResults} 
          students={students} 
          onSendSms={handleResultSms} 
          onAddResult={handleAddResult}
          onUpdateResult={handleUpdateResult}
          onDeleteResult={handleDeleteResult}
          isAdmin={isAdmin || isTeacher}
          schoolSettings={schoolSettings}
        />;
      case 'ai-tools':
        return <AITools 
          students={isStudentOrParent ? [currentUser as Student] : students} 
          results={results} 
          archive={aiArchive}
          onSaveToArchive={handleSaveAIContent}
          onUpdateArchive={handleUpdateAIContent}
          onDeleteArchive={handleDeleteAIContent}
          schoolName={schoolSettings.name}
        />;
      case 'fees':
        return <FinanceModule 
          payments={isStudentOrParent ? payments.filter(p => p.studentId === loggedInUserId) : payments} 
          students={students}
          onProcessPayment={handleProcessPayment}
          onUpdatePayment={handleUpdatePayment}
          onDeletePayment={handleDeletePayment}
          isAdmin={isAdmin}
        />;
      case 'profile':
        return <AdminProfile user={adminProfile} onUpdateProfile={handleUpdateAdminProfile} />;
      case 'notifications':
        return <NotificationModule 
          students={students} 
          logs={smsLogs} 
          onSendNotification={sendNotification} 
          schoolName={schoolSettings.name}
        />;
      case 'settings':
        return <SettingsModule 
          currentTheme={theme} 
          schoolSettings={schoolSettings} 
          onUpdateTheme={setTheme} 
          onUpdateSchool={setSchoolSettings} 
        />;
      default:
        return <div className="p-10 text-center text-gray-400 italic">Module development in progress</div>;
    }
  };

  return (
    <Layout 
      activeRole={activeRole} 
      activeView={activeView} 
      setActiveView={setActiveView} 
      onLogout={handleLogout}
      user={currentUser}
      onOpenAI={() => setIsChatOpen(true)}
      schoolSettings={schoolSettings}
    >
      {renderView()}
      <AIChatbot 
        studentData={isStudentOrParent ? (currentUser as Student) : undefined} 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        schoolSettings={schoolSettings}
      />
    </Layout>
  );
};

export default App;
