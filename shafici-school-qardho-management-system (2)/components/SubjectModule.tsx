
import React, { useState } from 'react';
import { Subject, Grade } from '../types';
import { Book, Plus, Pencil, Trash2, X, Search, GraduationCap } from 'lucide-react';

interface SubjectModuleProps {
  subjects: Subject[];
  onAddSubject: (subject: Omit<Subject, 'id'>) => void;
  onUpdateSubject: (id: string, updates: Partial<Subject>) => void;
  onDeleteSubject: (id: string) => void;
}

const SubjectModule: React.FC<SubjectModuleProps> = ({ subjects, onAddSubject, onUpdateSubject, onDeleteSubject }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [grades, setGrades] = useState<Grade[]>([]);

  const filteredSubjects = subjects.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (subject?: Subject) => {
    if (subject) {
      setEditingSubject(subject);
      setName(subject.name);
      setCode(subject.code);
      setDescription(subject.description || '');
      setGrades(subject.grades);
    } else {
      setEditingSubject(null);
      setName('');
      setCode('');
      setDescription('');
      setGrades([]);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSubject(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectData = { name, code, description, grades };

    if (editingSubject) {
      onUpdateSubject(editingSubject.id, subjectData);
    } else {
      onAddSubject(subjectData);
    }
    handleCloseModal();
  };

  const toggleGrade = (grade: Grade) => {
    setGrades(prev => 
      prev.includes(grade) ? prev.filter(g => g !== grade) : [...prev, grade]
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Maadooyinka (Subjects)</h3>
            <p className="text-sm text-gray-500 font-medium">Manage school curriculum and subjects</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search subjects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-gray-50 border-gray-100 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
              />
            </div>
            <button 
              onClick={() => handleOpenModal()}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-black flex items-center shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 mr-2" />
              Kudar Maado
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Maadada (Subject)</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Code</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Fasallada (Grades)</th>
                <th className="px-8 py-4 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Hawlaha</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredSubjects.map((subject) => (
                <tr key={subject.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mr-4 border border-indigo-100 shadow-sm">
                        <Book className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{subject.name}</p>
                        <p className="text-[10px] text-gray-400 font-medium truncate max-w-[200px]">{subject.description || 'No description'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <span className="text-xs font-black text-indigo-600 bg-indigo-50/50 px-2 py-1 rounded-md uppercase border border-indigo-100/50">
                      {subject.code}
                    </span>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {subject.grades.sort((a,b)=>a-b).map(g => (
                        <span key={g} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold rounded border border-gray-200 uppercase">
                          G{g}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => handleOpenModal(subject)}
                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all border border-transparent hover:border-indigo-100"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => { if(confirm('Tirtir maadadan?')) onDeleteSubject(subject.id) }}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-lg overflow-hidden transform transition-all scale-100">
            <div className="bg-indigo-600 p-8 flex justify-between items-center text-white">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center mr-4 backdrop-blur-md">
                  <Book className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black tracking-tight">{editingSubject ? 'Wax ka bedel Maado' : 'Kudar Maado Cusub'}</h3>
              </div>
              <button onClick={handleCloseModal} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Subject Name</label>
                  <input required value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Arabic Language" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Subject Code</label>
                  <input required value={code} onChange={e => setCode(e.target.value)} className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none uppercase" placeholder="ARA-01" />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none" rows={2} placeholder="Brief details about the subject..." />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Apply to Grades</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1,2,3,4,5,6,7,8].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleGrade(g as Grade)}
                      className={`py-2 rounded-xl text-xs font-black transition-all border-2 ${
                        grades.includes(g as Grade)
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg'
                        : 'bg-white border-gray-100 text-gray-400 hover:border-indigo-100'
                      }`}
                    >
                      G{g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex space-x-3">
                <button type="button" onClick={handleCloseModal} className="flex-1 px-4 py-4 text-gray-400 rounded-2xl font-black hover:bg-gray-50 transition-colors">Ka Noqo</button>
                <button type="submit" className="flex-1 px-4 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all transform active:scale-95">
                  {editingSubject ? 'Keydi Isbedelka' : 'Keydi Maadada'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectModule;
