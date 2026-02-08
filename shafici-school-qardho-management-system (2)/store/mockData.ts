
import { Student, Teacher, UserRole, ExamResult, PaymentRecord, SMSLog, AttendanceRecord, CalendarEvent, TimetableEntry, Subject } from '../types';

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sub1', name: 'Mathematics', code: 'MATH-01', description: 'Core mathematics curriculum', grades: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'sub2', name: 'Science', code: 'SCI-01', description: 'General science and physics', grades: [4, 5, 6, 7, 8] },
  { id: 'sub3', name: 'English', code: 'ENG-01', description: 'English language and literature', grades: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'sub4', name: 'Somali', code: 'SOM-01', description: 'Somali language and culture', grades: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'sub5', name: 'Social Studies', code: 'SOC-01', description: 'History and geography', grades: [1, 2, 3, 4] },
];

export const INITIAL_STUDENTS: Student[] = [
  { id: '1', studentId: 'SSQ-2024-001', name: 'Ahmed Farah', grade: 4, parentPhone: '252634441122', attendance: 92, feesStatus: 'Paid', lastPayment: '2024-03-01' },
  { id: '2', studentId: 'SSQ-2024-002', name: 'Zahra Ali', grade: 8, parentPhone: '252634441133', attendance: 85, feesStatus: 'Partial', lastPayment: '2024-02-15' },
  { id: '3', studentId: 'SSQ-2024-003', name: 'Mohamed Osman', grade: 1, parentPhone: '252634441144', attendance: 78, feesStatus: 'Unpaid' },
  { id: '4', studentId: 'SSQ-2024-004', name: 'Idil Jama', grade: 6, parentPhone: '252634441155', attendance: 98, feesStatus: 'Paid', lastPayment: '2024-03-05' },
];

export const INITIAL_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Mr. Hassan Barre', subjects: ['Mathematics', 'Science'], assignedGrades: [4, 5, 6], email: 'hassan@shafici.edu' },
  { id: 't2', name: 'Ms. Faduma Duale', subjects: ['English', 'Social Studies'], assignedGrades: [1, 2, 3], email: 'faduma@shafici.edu' },
];

export const INITIAL_EXAMS: ExamResult[] = [
  {
    id: 'e1',
    studentId: 'SSQ-2024-001',
    studentGrade: 4,
    examType: 'Midterm',
    term: 'Term 1 2024',
    date: '2024-02-10',
    subjects: [
      { name: 'Math', marks: 85, total: 100 },
      { name: 'Science', marks: 78, total: 100 },
      { name: 'English', marks: 92, total: 100 },
    ]
  },
  {
    id: 'e2',
    studentId: 'SSQ-2024-002',
    studentGrade: 8,
    examType: 'Midterm',
    term: 'Term 1 2024',
    date: '2024-02-10',
    subjects: [
      { name: 'Math', marks: 45, total: 100 },
      { name: 'Science', marks: 52, total: 100 },
      { name: 'English', marks: 60, total: 100 },
    ]
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  { id: 'p1', studentId: 'SSQ-2024-001', amount: 45, date: '2024-03-01', method: 'EVC Plus', status: 'Completed', description: 'March 2024 Fees' },
];

export const INITIAL_SMS: SMSLog[] = [
  { id: 's1', to: '252634441122', message: 'Hambalyo! Natiijada imtixaanka Ahmed Farah waa la daabacay. Fadlan ka eeg mareegta dugsiga.', timestamp: '2024-02-11 10:00', type: 'Result' },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att1', studentId: 'SSQ-2024-001', date: '2024-03-10', status: 'Present', grade: 4 },
  { id: 'att2', studentId: 'SSQ-2024-002', date: '2024-03-10', status: 'Absent', grade: 8 },
];

export const INITIAL_CALENDAR: CalendarEvent[] = [
  { id: 'cal1', title: 'Eid al-Fitr Holiday', date: '2024-04-10', category: 'Holiday', description: 'School closed for Eid celebrations.' },
  { id: 'cal2', title: 'Final Term Exams', date: '2024-05-15', category: 'Exam', description: 'End of year final examinations begin.' },
  { id: 'cal3', title: 'Parent-Teacher Meeting', date: '2024-03-25', category: 'Meeting', description: 'Discussing student progress for Term 1.' },
];

export const INITIAL_TIMETABLE: TimetableEntry[] = [
  { id: 'tt1', grade: 4, day: 'Saturday', period: 1, subject: 'Mathematics', teacherId: 't1' },
  { id: 'tt2', grade: 4, day: 'Saturday', period: 2, subject: 'Somali', teacherId: 't2' },
  { id: 'tt3', grade: 4, day: 'Sunday', period: 1, subject: 'Science', teacherId: 't1' },
];
