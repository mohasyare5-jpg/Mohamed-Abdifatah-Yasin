
import React, { useState } from 'react';
import { Teacher, Grade } from '../types';
import { MessageCircle, Mail, Plus, X, GraduationCap, BookOpen } from 'lucide-react';

interface TeacherListProps {
  teachers: Teacher[];
  onAddTeacher?: (teacher: Omit<Teacher, 'id'>) => void;
}

const TeacherList: React.FC<TeacherListProps> = ({ teachers, onAddTeacher }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subjects, setSubjects] = useState('');
  const [assignedGrades, setAssignedGrades] = useState<number[]>([]);

  const openWhatsApp = (phone: string = '252630000000', name: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const message = encodeURIComponent(`Salaam, macalin ${name}. Waxaan rabaa inaan kaala hadlo hawlaha dugsiga.`);
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddTeacher) {
      onAddTeacher({
        name,
        email,
        subjects: subjects.split(',').map(s => s.trim()),
        assignedGrades: assignedGrades as Grade[]
      });
      setIsModalOpen(false);
      setName('');
      setEmail('');
      setSubjects('');
      setAssignedGrades([]);
    }
  };

  const toggleGrade = (grade: number) => {
    setAssignedGrades(prev => 
      prev.includes(grade) ? prev.filter(g => g !== grade) : [...prev, grade]
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Maamulka Macalimiinta</h3>
            <p className="text-sm text-gray-500">Kudar ama maamul macalimiinta dugsiga</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 transition flex items-center shadow-lg shadow-indigo-100"
          >
            <Plus className="w-5 h-5 mr-2" />
            Kudar Macalin Cusub
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Subjects</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Grades</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold border border-indigo-200">
                        {teacher.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-gray-900">{teacher.name}</div>
                        <div className="text-xs text-gray-400 font-medium">{teacher.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {teacher.subjects.map(s => (
                        <span key={s} className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] rounded-md font-bold uppercase border border-indigo-100">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex -space-x-2">
                      {teacher.assignedGrades.map(g => (
                        <div key={g} className="h-7 w-7 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600 shadow-sm" title={`Grade ${g}`}>
                          {g}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => openWhatsApp('252630000000', teacher.name)}
                        className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition-colors border border-green-100"
                        title="WhatsApp Contact"
                      >
                        <MessageCircle className="w-4.5 h-4.5" />
                      </button>
                      <a href={`mailto:${teacher.email}`} className="p-1.5 bg-gray-50 text-gray-400 hover:text-indigo-600 rounded-lg transition-colors border border-gray-100">
                        <Mail className="w-4.5 h-4.5" />
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-indigo-600 hover:text-indigo-900 font-bold mr-4">Update</button>
                    <button className="text-red-600 hover:text-red-900 font-bold">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Teacher Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all">
            <div className="bg-indigo-600 p-8 flex justify-between items-center text-white">
              <div className="flex items-center">
                <GraduationCap className="w-8 h-8 mr-4" />
                <div>
                  <h3 className="text-2xl font-black">Diiwaangeli Macalin</h3>
                  <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mt-1">Dugsiga Shafici Qardho</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Magaca Buuxa</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} type="text" className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Mr. Hassan Barre" />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="hassan@shafici.edu" />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Subjects (kuma kala saar)</label>
                  <input required value={subjects} onChange={(e) => setSubjects(e.target.value)} type="text" className="w-full bg-gray-50 border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Math, Science, Somali" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Fasallada loo xilsaaray (Assigned Grades)</label>
                <div className="grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => toggleGrade(g)}
                      className={`py-3 rounded-2xl text-sm font-black transition-all border-2 ${
                        assignedGrades.includes(g) 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                        : 'bg-white border-gray-100 text-gray-400 hover:border-indigo-200'
                      }`}
                    >
                      G{g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex space-x-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-4 text-gray-400 rounded-2xl font-black hover:bg-gray-50 transition-colors">Ka Noqo</button>
                <button type="submit" className="flex-1 px-4 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all transform active:scale-95">Keydi Macalinka</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherList;
