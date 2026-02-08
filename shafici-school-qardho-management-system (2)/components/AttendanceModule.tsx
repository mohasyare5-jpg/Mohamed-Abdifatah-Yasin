
import React, { useState, useEffect } from 'react';
import { Student, AttendanceRecord, Grade } from '../types';
import { CheckCircle2, XCircle, Clock, Save, Calendar as CalendarIcon, Users, Trash2, Pencil, RefreshCw } from 'lucide-react';

interface AttendanceModuleProps {
  students: Student[];
  attendanceRecords: AttendanceRecord[];
  onSaveAttendance: (records: Omit<AttendanceRecord, 'id'>[]) => void;
  onDeleteRecord?: (studentId: string, date: string) => void;
}

const AttendanceModule: React.FC<AttendanceModuleProps> = ({ students, attendanceRecords, onSaveAttendance, onDeleteRecord }) => {
  const [selectedGrade, setSelectedGrade] = useState<Grade>(4);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentAttendance, setCurrentAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late' | null>>({});

  const filteredStudents = students.filter(s => s.grade === selectedGrade);

  // Sync state with existing records when date or grade changes
  useEffect(() => {
    const existingForDay = attendanceRecords.filter(r => r.date === date && r.grade === selectedGrade);
    const newState: Record<string, 'Present' | 'Absent' | 'Late' | null> = {};
    
    // Initialize current students to null (unmarked)
    filteredStudents.forEach(s => {
      newState[s.studentId] = null;
    });

    // Overlay existing records
    existingForDay.forEach(record => {
      newState[record.studentId] = record.status;
    });

    setCurrentAttendance(newState);
  }, [date, selectedGrade, attendanceRecords, students]);

  const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setCurrentAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = () => {
    // Only save students that have been marked
    const records = Object.entries(currentAttendance)
      .filter(([_, status]) => status !== null)
      .map(([studentId, status]) => ({
        studentId,
        date,
        status: status as 'Present' | 'Absent' | 'Late',
        grade: selectedGrade
      }));

    if (records.length === 0) {
      alert('Fadlan dooro xaaladda ardayga ka hor inta aadan keydin.');
      return;
    }

    onSaveAttendance(records);
    alert('Attendance-ka waa la keydiyay! (Attendance saved successfully)');
  };

  const handleDeleteEntry = (studentId: string) => {
    if (confirm('Ma hubaal ayaad tahay inaad tirtirto diiwaanka imaanshaha ee ardaygan maanta?')) {
      if (onDeleteRecord) {
        onDeleteRecord(studentId, date);
      }
      setCurrentAttendance(prev => ({ ...prev, [studentId]: null }));
    }
  };

  const stats = {
    present: Object.values(currentAttendance).filter(v => v === 'Present').length,
    absent: Object.values(currentAttendance).filter(v => v === 'Absent').length,
    late: Object.values(currentAttendance).filter(v => v === 'Late').length,
    unmarked: filteredStudents.length - Object.values(currentAttendance).filter(v => v !== null).length
  };

  const hasExistingData = attendanceRecords.some(r => r.date === date && r.grade === selectedGrade);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Filters & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-6 w-full md:w-auto">
            <div className="flex-1 min-w-[120px]">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Fasalka (Grade)</label>
              <select 
                value={selectedGrade} 
                onChange={(e) => setSelectedGrade(Number(e.target.value) as Grade)}
                className="w-full bg-slate-50 border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
              >
                {[1,2,3,4,5,6,7,8].map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>
            <div className="flex-1 min-w-[160px]">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Taariikhda</label>
              <div className="relative">
                <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-11 pr-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
                />
              </div>
            </div>
          </div>
          <button 
            onClick={handleSave}
            className="w-full md:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]"
          >
            {hasExistingData ? <RefreshCw className="w-4 h-4 mr-2" /> : <Save className="w-4 h-4 mr-2" />}
            {hasExistingData ? 'Cusboonaysii' : 'Keydi Record-ka'}
          </button>
        </div>

        {/* Quick Stats */}
        <div className="lg:col-span-2 bg-indigo-900 rounded-[32px] p-6 shadow-xl flex items-center justify-around text-white border border-white/5">
          <div className="text-center">
            <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">Jooga</p>
            <p className="text-2xl font-black">{stats.present}</p>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div className="text-center">
            <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">Maqan</p>
            <p className="text-2xl font-black text-rose-400">{stats.absent}</p>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div className="text-center">
            <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">Daahay</p>
            <p className="text-2xl font-black text-amber-400">{stats.late}</p>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div className="text-center">
            <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest mb-1">Dhiman</p>
            <p className="text-2xl font-black opacity-40">{stats.unmarked}</p>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <div className="flex items-center">
            <Users className="w-6 h-6 text-indigo-500 mr-3" />
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Diiwaanka Imaanshaha (Attendance List)</h3>
          </div>
          {hasExistingData && (
            <span className="px-4 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100/50 flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
              Waa la keydiyay (Saved)
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Magaca Ardayga</th>
                <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Xaaladda Imaanshaha (Mark Status)</th>
                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest w-24">Hawlaha</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {filteredStudents.length > 0 ? filteredStudents.map((student) => {
                const currentStatus = currentAttendance[student.studentId];
                return (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-11 w-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black mr-4 shadow-inner">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 tracking-tight">{student.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{student.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex justify-center space-x-3">
                        {[
                          { id: 'Present', label: 'Jooga', icon: CheckCircle2, activeColor: 'bg-emerald-500 text-white shadow-emerald-100', inactiveColor: 'bg-slate-50 text-slate-300 hover:text-emerald-500 hover:bg-emerald-50' },
                          { id: 'Absent', label: 'Maqan', icon: XCircle, activeColor: 'bg-rose-500 text-white shadow-rose-100', inactiveColor: 'bg-slate-50 text-slate-300 hover:text-rose-500 hover:bg-rose-50' },
                          { id: 'Late', label: 'Daahay', icon: Clock, activeColor: 'bg-amber-500 text-white shadow-amber-100', inactiveColor: 'bg-slate-50 text-slate-300 hover:text-amber-500 hover:bg-amber-50' },
                        ].map((status) => {
                          const isActive = currentStatus === status.id;
                          return (
                            <button
                              key={status.id}
                              onClick={() => handleStatusChange(student.studentId, status.id as any)}
                              className={`flex items-center px-5 py-2.5 rounded-2xl border transition-all transform active:scale-95 ${
                                isActive 
                                ? `${status.activeColor} border-transparent shadow-lg font-black` 
                                : `${status.inactiveColor} border-slate-100 font-bold`
                              }`}
                            >
                              <status.icon className={`w-4 h-4 mr-2 ${isActive ? 'scale-110' : ''}`} />
                              <span className="text-[10px] uppercase tracking-widest">{status.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right">
                      {currentStatus && (
                        <button 
                          onClick={() => handleDeleteEntry(student.studentId)}
                          className="p-3 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all active:scale-90"
                          title="Tirtir Diiwaanka"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={3} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center opacity-10">
                      <Users className="w-24 h-24 mb-6" />
                      <p className="font-black text-2xl tracking-tighter uppercase">Ma jiro arday dhiganaya Fasalka {selectedGrade}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceModule;
