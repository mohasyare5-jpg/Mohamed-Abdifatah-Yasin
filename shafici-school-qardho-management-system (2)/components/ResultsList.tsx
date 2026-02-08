
import React, { useState, useEffect } from 'react';
import { ExamResult, Student, Grade } from '../types';
import { ClipboardList, Plus, X, Search, FileDown, Send, Pencil, Trash2, GraduationCap } from 'lucide-react';

interface ResultsListProps {
  results: ExamResult[];
  students: Student[];
  onSendSms: (student: Student, result: ExamResult) => void;
  onAddResult?: (result: Omit<ExamResult, 'id'>) => void;
  onUpdateResult?: (id: string, updates: Partial<ExamResult>) => void;
  onDeleteResult?: (id: string) => void;
  isAdmin?: boolean;
}

const ResultsList: React.FC<ResultsListProps> = ({ results, students, onSendSms, onAddResult, onUpdateResult, onDeleteResult, isAdmin }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResult, setEditingResult] = useState<ExamResult | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<Grade>(1);
  const [examType, setExamType] = useState<'Midterm' | 'Final'>('Midterm');
  const [term, setTerm] = useState('Term 1 2024');
  const [marks, setMarks] = useState<{name: string, marks: string}[]>([
    { name: 'Somali', marks: '' },
    { name: 'Math', marks: '' },
    { name: 'Science', marks: '' },
    { name: 'English', marks: '' }
  ]);

  // Automatically update grade when a student is selected
  useEffect(() => {
    if (selectedStudentId && !editingResult) {
      const student = students.find(s => s.studentId === selectedStudentId);
      if (student) setSelectedGrade(student.grade);
    }
  }, [selectedStudentId, students, editingResult]);

  const getLetterGrade = (percentage: number) => {
    if (percentage >= 90) return { label: 'A', color: 'bg-amber-500 text-white shadow-amber-200' };
    if (percentage >= 80) return { label: 'B', color: 'bg-indigo-500 text-white shadow-indigo-200' };
    if (percentage >= 70) return { label: 'C', color: 'bg-emerald-500 text-white shadow-emerald-200' };
    if (percentage >= 50) return { label: 'D', color: 'bg-blue-500 text-white shadow-blue-200' };
    return { label: 'F', color: 'bg-rose-500 text-white shadow-rose-200' };
  };

  const handleOpenModal = (result?: ExamResult) => {
    if (result) {
      setEditingResult(result);
      setSelectedStudentId(result.studentId);
      setSelectedGrade(result.studentGrade);
      setExamType(result.examType);
      setTerm(result.term);
      setMarks(result.subjects.map(s => ({ name: s.name, marks: s.marks.toString() })));
    } else {
      setEditingResult(null);
      setSelectedStudentId('');
      setSelectedGrade(1);
      setExamType('Midterm');
      setTerm('Term 1 2024');
      setMarks([
        { name: 'Somali', marks: '' },
        { name: 'Math', marks: '' },
        { name: 'Science', marks: '' },
        { name: 'English', marks: '' }
      ]);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingResult(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    const resultData = {
      studentId: selectedStudentId,
      studentGrade: selectedGrade,
      examType,
      term,
      date: editingResult ? editingResult.date : new Date().toISOString().split('T')[0],
      subjects: marks.map(m => ({
        name: m.name,
        marks: Number(m.marks) || 0,
        total: 100
      }))
    };

    if (editingResult && onUpdateResult) {
      onUpdateResult(editingResult.id, resultData);
    } else if (onAddResult) {
      onAddResult(resultData);
    }
    
    handleCloseModal();
  };

  const updateMark = (index: number, val: string) => {
    const newMarks = [...marks];
    newMarks[index].marks = val;
    setMarks(newMarks);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Xarunta Natiijooyinka</h3>
            <p className="text-sm text-slate-400 font-medium mt-1">Natiijooyinka tacliinta iyo darajooyinka ardayda</p>
          </div>
          <div className="flex space-x-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none inline-flex items-center justify-center px-6 py-3 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition shadow-sm active:scale-95">
              <FileDown className="w-4 h-4 mr-2" />
              Warbixin
            </button>
            {isAdmin && (
              <button 
                onClick={() => handleOpenModal()}
                className="flex-1 md:flex-none inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 transition shadow-xl shadow-indigo-100 active:scale-95"
              >
                <Plus className="w-4 h-4 mr-2" />
                Gali Natiijo
              </button>
            )}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Ardayga</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Fasalka</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Imtixaanka</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Maadooyinka</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Darajada</th>
                <th className="px-8 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Hawlaha</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {results.length > 0 ? results.map((result) => {
                const student = students.find(s => s.studentId === result.studentId);
                const totalMarks = result.subjects.reduce((a, b) => a + b.marks, 0);
                const maxPossible = result.subjects.reduce((a, b) => a + b.total, 0);
                const percentage = Math.round((totalMarks / maxPossible) * 100);
                const gradeInfo = getLetterGrade(percentage);

                return (
                  <tr key={result.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="text-sm font-black text-slate-900 tracking-tight">{result.studentId}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{student?.name || 'Unknown'}</div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex items-center text-xs font-black text-slate-600">
                        <GraduationCap className="w-3.5 h-3.5 mr-2 text-indigo-400" />
                        G{result.studentGrade}
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="inline-flex items-center px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase border border-indigo-100/50">
                        {result.examType}
                      </div>
                      <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest ml-2">{result.term}</div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {result.subjects.map(s => (
                          <div key={s.name} className="flex flex-col items-center p-2 bg-slate-50 border border-slate-100 rounded-xl min-w-[55px] group-hover:bg-white transition-all">
                            <span className="text-[8px] uppercase text-slate-400 font-black mb-0.5">{s.name}</span>
                            <span className={`text-xs font-black ${s.marks < 50 ? 'text-rose-500' : 'text-slate-800'}`}>{s.marks}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className={`h-11 w-11 rounded-2xl flex items-center justify-center font-black text-xs border-2 transition-transform group-hover:scale-110 ${
                          percentage >= 50 ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-rose-500 bg-rose-50 text-rose-600'
                        }`}>
                          {percentage}%
                        </div>
                        <div className={`h-11 w-11 rounded-2xl flex items-center justify-center font-black text-sm shadow-lg ${gradeInfo.color}`}>
                          {gradeInfo.label}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => student && onSendSms(student, result)}
                          className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 text-[9px] font-black rounded-xl hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest border border-indigo-100 active:scale-95"
                        >
                          <Send className="w-3.5 h-3.5 mr-2" />
                          SMS
                        </button>
                        {isAdmin && (
                          <div className="flex items-center space-x-1 pl-2 border-l border-slate-100">
                            <button 
                              onClick={() => handleOpenModal(result)}
                              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all active:scale-90"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => onDeleteResult?.(result.id)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all active:scale-90"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center opacity-20">
                      <ClipboardList className="w-16 h-16 mb-4" />
                      <p className="font-black text-lg">Natiijooyin lama helin</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden transform transition-all scale-100 animate-scale-in">
            <div className="bg-indigo-600 p-8 flex justify-between items-center text-white relative">
              <div className="flex items-center relative z-10">
                <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-md border border-white/20 shadow-lg">
                  <ClipboardList className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">{editingResult ? 'Wax ka bedel Natiijada' : 'Gali Natiijo Cusub'}</h3>
                  <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Nidaamka Shafici Qardho</p>
                </div>
              </div>
              <button onClick={handleCloseModal} className="hover:bg-white/20 p-2.5 rounded-2xl transition-all relative z-10 active:scale-90">
                <X className="w-6 h-6" />
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Ardayga</label>
                  <select 
                    required 
                    value={selectedStudentId} 
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full bg-slate-50 border-slate-100 rounded-3xl p-4.5 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-inner"
                  >
                    <option value="">-- Dooro Arday --</option>
                    {students.map(s => (
                      <option key={s.id} value={s.studentId}>{s.name} ({s.studentId})</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Fasalka (Grade)</label>
                  <select 
                    value={selectedGrade} 
                    onChange={(e) => setSelectedGrade(Number(e.target.value) as Grade)}
                    className="w-full bg-slate-50 border-slate-100 rounded-3xl p-4.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(g => (
                      <option key={g} value={g}>Fasalka {g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Imtixaanka</label>
                  <select 
                    value={examType} 
                    onChange={(e) => setExamType(e.target.value as any)} 
                    className="w-full bg-slate-50 border-slate-100 rounded-3xl p-4.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
                  >
                    <option value="Midterm">Midterm Exam</option>
                    <option value="Final">Final Exam</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Term / Xilli</label>
                  <input 
                    required 
                    value={term} 
                    onChange={(e) => setTerm(e.target.value)} 
                    className="w-full bg-slate-50 border-slate-100 rounded-3xl p-4.5 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
                    placeholder="e.g. Term 1 2024"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Maadooyinka (Subject Marks)</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {marks.map((m, idx) => (
                    <div key={m.name} className="space-y-2">
                      <div className="bg-slate-50 p-4 rounded-[2rem] border border-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all shadow-inner">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 text-center">{m.name}</p>
                        <input 
                          type="number"
                          max="100"
                          min="0"
                          value={m.marks}
                          onChange={(e) => updateMark(idx, e.target.value)}
                          className="w-full bg-transparent text-center font-black text-lg outline-none text-slate-900 placeholder:text-slate-200"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex space-x-4">
                <button 
                  type="button" 
                  onClick={handleCloseModal} 
                  className="flex-1 py-4.5 text-slate-400 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 rounded-3xl transition-colors active:scale-95"
                >
                  Ka Noqo
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-4.5 bg-indigo-600 text-white rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]"
                >
                  {editingResult ? 'Keydi Isbedelka' : 'Keydi Natiijada'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsList;
