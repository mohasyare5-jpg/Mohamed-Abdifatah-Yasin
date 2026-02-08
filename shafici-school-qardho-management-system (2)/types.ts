
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT'
}

export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface AppTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface SchoolSettings {
  name: string;
  location: string;
  motto: string;
  logo?: string;
  fontFamily: string;
  social: {
    whatsapp: string;
    facebook: string;
    telegram: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location?: string;
  address?: string;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  grade: Grade;
  parentPhone: string;
  attendance: number; // percentage
  feesStatus: 'Paid' | 'Unpaid' | 'Partial';
  lastPayment?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  description?: string;
  grades: Grade[];
}

export interface Teacher {
  id: string;
  name: string;
  subjects: string[];
  assignedGrades: Grade[];
  email: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  studentGrade: Grade;
  examType: 'Midterm' | 'Final';
  subjects: {
    name: string;
    marks: number;
    total: number;
  }[];
  term: string;
  date: string;
}

export interface SavedAIContent {
  id: string;
  title: string;
  type: 'Analysis' | 'Exam' | 'Lesson Plan' | 'Document';
  content: string;
  createdAt: string;
  createdBy: string;
  metadata?: {
    subject?: string;
    grade?: number;
    studentId?: string;
  };
}

export interface PaymentRecord {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  method: 'EVC Plus' | 'Sahal' | '090' | 'Cash';
  status: 'Completed' | 'Pending';
  description: string;
}

export interface SMSLog {
  id: string;
  to: string;
  message: string;
  timestamp: string;
  type: 'Result' | 'Attendance' | 'Fees';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
  grade: Grade;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  category: 'Holiday' | 'Exam' | 'Event' | 'Meeting';
  description?: string;
}

export interface TimetableEntry {
  id: string;
  grade: Grade;
  day: 'Saturday' | 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
  period: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  subject: string;
  teacherId: string;
}
