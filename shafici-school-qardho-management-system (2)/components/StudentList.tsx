
import React, { useState, useEffect } from 'react';
import { Student, Grade, SchoolSettings } from '../types';
import { Search, Plus, Trash2, AlertTriangle, UserPlus, X, Users, MessageCircle, Pencil, Filter } from 'lucide-react';

interface StudentListProps {
  students: Student[];
  onAbsentAlert?: (student: Student) => void;
  onAddStudent?: (student: Omit<Student, 'id' | 'studentId' | 'attendance' | 'feesStatus'>) => void;
  onUpdateStudent?: (id: string, updates: Partial<Student>) => void;
  onDeleteStudent?: (id: string) => void;
  schoolSettings: SchoolSettings;
}

const StudentList: React.FC<StudentListProps> = ({ students, onAbsentAlert, onAddStudent, onUpdateStudent, onDeleteStudent, schoolSettings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState<Grade>(1);
  const [newPhone, setNewPhone] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setNewName(editingStudent.name);
      setNewGrade(editingStudent.grade);
      setNewPhone(editingStudent.parentPhone);
    } else {
      setNewName('');
      setNewGrade(1);
      setNewPhone('');
    }
  }, [editingStudent]);

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent && onUpdateStudent) {
      onUpdateStudent(editingStudent.id, {
        name: newName,
        grade: newGrade,
        parentPhone: newPhone
      });
      setIsModalOpen(false);
      setEditingStudent(null);
    } else if (onAddStudent) {
      onAddStudent({
        name: newName,
        grade: newGrade,
        parentPhone: newPhone
      });
      setIsModalOpen(false);
    }
  };

  const handleEditClick = (student: Student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  const openWhatsApp = (phone: string, name: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = encodeURIComponent(`Salaam, ka socota ${schoolSettings.name}. Waxaan rabaa inaan kala hadlo ardayga ${name}.`);
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-xl group">
            <span className="absolute inset-y-0 left-0 pl-5 flex items-center text-slate-400 group-focus-within:text-indigo-600 transition-colors">
              <Search className="h-5 w-5" />
            </span>
            <input
              type="text"
              placeholder="Search by name or Student ID..."
              className="block w-full pl-12 pr-5 py-4 bg-slate-50/50 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-4 focus:ring-indigo-50 border-2 focus:border-indigo-600 outline-none text-sm font-bold transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-5 py-4 bg-slate-50 border border-slate-100 text-slate-600 rounded-[1.2rem] text-sm font-black uppercase tracking-widest hover:bg-slate-100 transition-all active-scale">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center px-6 py-4 bg-indigo-600 text-white rounded-[1.2rem] text-sm font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active-scale"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Student
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Student Info</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Grade</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Parent Phone</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fee Status</th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Attendance</th>
                <th className="px-10 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {filtered.length > 0 ? filtered.map((student, idx) => (
                <tr key={student.id} className={`hover:bg-slate-50/30 transition-all group animate-slide-up stagger-${(idx % 5) + 1}`}>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black border border-indigo-100 shadow-inner group-hover:rotate-[5deg] transition-all duration-500">
                        {student.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-black text-slate-900 tracking-tight">{student.name}</div>
                        <div className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest mt-0.5">{student.studentId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <span className="px-3 py-1 text-[10px] font-black bg-slate-50 text-slate-600 rounded-lg border border-slate-100 uppercase tracking-widest">Grade {student.grade}</span>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <div className="flex items-center space-x-3 group/phone">
                      <span className="text-sm font-bold text-slate-600">{student.parentPhone}</span>
                      <button 
                        onClick={() => openWhatsApp(student.parentPhone, student.name)}
                        className="p-2 text-emerald-600 bg-emerald-50 rounded-xl opacity-0 group-hover:opacity-100 transition-all transform active:scale-90 shadow-sm"
                        title="WhatsApp Contact"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full border ${
                      student.feesStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                      student.feesStatus === 'Partial' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                      'bg-rose-50 text-rose-700 border-rose-100'
                    }`}>
                      {student.feesStatus}
                    </span>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 h-2 w-20 bg-slate-100 rounded-full mr-3 shadow-inner overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${student.attendance > 85 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
                          style={{ width: `${student.attendance}%`, transitionDelay: `${idx * 100}ms` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-900 font-black">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 duration-500">
                      <button 
                        onClick={() => handleEditClick(student)}
                        className="p-2.5 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all active-scale"
                        title="Edit Student"
                      >
                        <Pencil className="w-4.5 h-4.5" />
                      </button>
                      <button 
                        onClick={() => onAbsentAlert?.(student)}
                        className="p-2.5 text-amber-600 hover:bg-amber-50 rounded-xl transition-all active-scale"
                        title="Send Absent Alert"
                      >
                        <AlertTriangle className="w-4.5 h-4.5" />
                      </button>
                      <button 
                        onClick={() => onDeleteStudent?.(student.id)}
                        className="p-2.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-all active-scale"
                        title="Delete Student"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center opacity-10">
                      <Users className="w-24 h-24 mb-6" />
                      <p className="font-black text-2xl tracking-tighter uppercase">No students found matching search criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-md overflow-hidden transform transition-all animate-scale-in">
            <div className="bg-[#0F172A] p-10 flex justify-between items-center text-white relative">
              <div className="flex items-center relative z-10">
                <div className="h-14 w-14 bg-indigo-600 rounded-2xl flex items-center justify-center mr-5 shadow-2xl shadow-indigo-500/20 group hover:rotate-[10deg] transition-all duration-500">
                  {editingStudent ? <Pencil className="w-7 h-7" /> : <UserPlus className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">{editingStudent ? 'Edit Student' : 'New Enrollment'}</h3>
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{schoolSettings.name}</p>
                </div>
              </div>
              <button onClick={closeModal} className="hover:bg-white/10 p-2.5 rounded-2xl transition-all relative z-10 active-scale">
                <X className="w-6 h-6" />
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-8 bg-white">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Student Full Name</label>
                <input 
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  type="text" 
                  className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] p-4.5 text-sm font-bold focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 outline-none transition-all" 
                  placeholder="e.g. Abdirahman Yusuf" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Grade Level</label>
                  <select 
                    value={newGrade}
                    onChange={(e) => setNewGrade(Number(e.target.value) as Grade)}
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] p-4.5 text-sm font-bold focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                  >
                    {[1,2,3,4,5,6,7,8].map(g => <option key={g} value={g}>Grade {g}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Parent Contact</label>
                  <input 
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    type="tel" 
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] p-4.5 text-sm font-bold focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 outline-none transition-all" 
                    placeholder="25263XXXX" 
                  />
                </div>
              </div>

              <div className="pt-6 flex space-x-4">
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="flex-1 px-4 py-4 text-slate-400 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 rounded-[1.5rem] transition-colors active-scale"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-4 bg-indigo-600 text-white rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] hover:bg-indigo-700 shadow-2xl shadow-indigo-100 transition-all active-scale"
                >
                  {editingStudent ? 'Save Changes' : 'Enroll Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
