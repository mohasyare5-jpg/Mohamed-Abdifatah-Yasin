
import React, { useState } from 'react';
import { TimetableEntry, Grade, Teacher } from '../types';
import { Clock, BookOpen, GraduationCap } from 'lucide-react';

interface TimetableModuleProps {
  entries: TimetableEntry[];
  teachers: Teacher[];
  activeGrade?: Grade;
  activeTeacherId?: string;
}

const TimetableModule: React.FC<TimetableModuleProps> = ({ entries, teachers, activeGrade = 4, activeTeacherId }) => {
  const days: TimetableEntry['day'][] = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const periods = [1, 2, 3, 4, 5, 6, 7];

  const [selectedGrade, setSelectedGrade] = useState<Grade>(activeGrade);

  const getEntry = (day: string, period: number) => {
    return entries.find(e => 
      e.day === day && 
      e.period === period && 
      (activeTeacherId ? e.teacherId === activeTeacherId : e.grade === selectedGrade)
    );
  };

  return (
    <div className="space-y-6">
      {!activeTeacherId && (
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Weekly Schedule</h3>
            <p className="text-sm text-gray-500 font-medium tracking-tight">Class timetable for Grade {selectedGrade}</p>
          </div>
          <div className="flex space-x-2">
            {[1,2,3,4,5,6,7,8].map(g => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g as Grade)}
                className={`w-10 h-10 rounded-xl font-bold text-xs border-2 transition-all ${
                  selectedGrade === g 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                  : 'bg-white border-gray-100 text-gray-400 hover:border-indigo-100'
                }`}
              >
                G{g}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th className="p-6 bg-gray-50 border-r border-b border-gray-100 w-32">
                <div className="flex flex-col items-center">
                  <Clock className="w-5 h-5 text-indigo-400 mb-1" />
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Period</span>
                </div>
              </th>
              {periods.map(p => (
                <th key={p} className="p-6 bg-gray-50 border-b border-gray-100 min-w-[140px]">
                  <span className="text-sm font-black text-gray-800">Period {p}</span>
                  <p className="text-[10px] text-gray-400 font-bold">{p === 4 ? 'Break (10:30)' : `${7 + p}:30 AM`}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map(day => (
              <tr key={day}>
                <td className="p-6 bg-gray-50 border-r border-b border-gray-100">
                  <span className="text-sm font-black text-indigo-900 uppercase tracking-tighter">{day}</span>
                </td>
                {periods.map(period => {
                  const entry = getEntry(day, period);
                  const teacher = teachers.find(t => t.id === entry?.teacherId);
                  
                  return (
                    <td key={period} className="p-4 border-b border-gray-100">
                      {entry ? (
                        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50 transition-all hover:shadow-md hover:bg-indigo-50 cursor-default">
                          <p className="text-sm font-black text-indigo-900 mb-1">{entry.subject}</p>
                          <div className="flex items-center text-[10px] font-bold text-indigo-400 uppercase">
                            <GraduationCap className="w-3 h-3 mr-1" />
                            {teacher?.name.split(' ').pop()}
                          </div>
                        </div>
                      ) : (
                        <div className="h-16 flex items-center justify-center opacity-10">
                          <BookOpen className="w-6 h-6" />
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimetableModule;
