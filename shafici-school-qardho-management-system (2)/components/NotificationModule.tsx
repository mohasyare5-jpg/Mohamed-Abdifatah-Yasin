
import React, { useState } from 'react';
import { SMSLog, Student, Grade } from '../types';
import { Send, MessageCircle, History, Users, User, ShieldAlert, BookOpen, DollarSign, CheckCircle2, Search } from 'lucide-react';

interface NotificationModuleProps {
  students: Student[];
  logs: SMSLog[];
  onSendNotification: (to: string, message: string, type: SMSLog['type']) => void;
}

const NotificationModule: React.FC<NotificationModuleProps> = ({ students, logs, onSendNotification }) => {
  const [activeTab, setActiveTab] = useState<'send' | 'logs'>('send');
  const [recipientType, setRecipientType] = useState<'single' | 'grade' | 'all'>('single');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<Grade>(1);
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState<SMSLog['type']>('Attendance');
  const [commChannel, setCommChannel] = useState<'SMS' | 'WhatsApp'>('SMS');

  const templates = {
    Attendance: "Ogaysiis: Ardaygaaga maanta ma iman dugsiga. Fadlan nala soo xidhiidh si aad u xaqiijiso sababta. Mahadsanid, Shafici School.",
    Fees: "Fadlan ogow in lacagtii dugsiga ee bishan ay dhiman tahay. Waxaan kaa codsanaynaa inaad bixiso inta aan la gaadhin xilliga kama dambaysta ah. Mahadsanid.",
    Result: "Hambalyo! Natiijadii imtixaanka ee ardaygaaga waa diyaar. Fadlan ka eeg mareegta dugsiga ama soo booqo xafiiska."
  };

  const applyTemplate = (type: SMSLog['type']) => {
    setMsgType(type);
    setMessage(templates[type]);
  };

  const handleSend = () => {
    if (!message.trim()) return;

    if (recipientType === 'single') {
      const student = students.find(s => s.studentId === selectedStudentId);
      if (student) {
        onSendNotification(student.parentPhone, message, msgType);
        if (commChannel === 'WhatsApp') {
          const cleanPhone = student.parentPhone.replace(/\D/g, '');
          window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
        }
      }
    } else if (recipientType === 'grade') {
      const gradeStudents = students.filter(s => s.grade === selectedGrade);
      gradeStudents.forEach(s => onSendNotification(s.parentPhone, message, msgType));
      alert(`${gradeStudents.length} SMS ayaa loo diray fasalka ${selectedGrade}.`);
    } else {
      students.forEach(s => onSendNotification(s.parentPhone, message, msgType));
      alert(`${students.length} SMS ayaa loo diray dhamaan waalidiinta.`);
    }

    setMessage('');
    setSelectedStudentId('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm max-w-sm">
        <button
          onClick={() => setActiveTab('send')}
          className={`flex-1 flex items-center justify-center py-2.5 rounded-xl transition-all font-black text-xs uppercase tracking-widest ${
            activeTab === 'send' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Send className="w-4 h-4 mr-2" />
          Farriin Cusub
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`flex-1 flex items-center justify-center py-2.5 rounded-xl transition-all font-black text-xs uppercase tracking-widest ${
            activeTab === 'logs' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <History className="w-4 h-4 mr-2" />
          Diiwaanka (Logs)
        </button>
      </div>

      {activeTab === 'send' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Message Composer */}
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm space-y-8">
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-2">Qor Farriinta (Compose)</h3>
              <p className="text-gray-500 font-medium text-sm">Dir SMS ama WhatsApp ogeysiis ah.</p>
            </div>

            <div className="space-y-6">
              {/* Recipient Selection */}
              <div className="grid grid-cols-3 gap-2 bg-gray-50 p-1.5 rounded-2xl">
                {(['single', 'grade', 'all'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setRecipientType(type)}
                    className={`py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      recipientType === type ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {type === 'single' ? 'Arday' : type === 'grade' ? 'Fasal' : 'Dhammaan'}
                  </button>
                ))}
              </div>

              {recipientType === 'single' && (
                <div className="animate-in slide-in-from-top-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Recipient Student</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      <option value="">-- Dooro Arday --</option>
                      {students.map(s => <option key={s.id} value={s.studentId}>{s.name} ({s.studentId})</option>)}
                    </select>
                  </div>
                </div>
              )}

              {recipientType === 'grade' && (
                <div className="animate-in slide-in-from-top-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Select Grade</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(g => (
                      <button
                        key={g}
                        onClick={() => setSelectedGrade(g as Grade)}
                        className={`py-2 rounded-xl text-xs font-black transition-all border ${
                          selectedGrade === g ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-gray-50 border-gray-100 text-gray-500'
                        }`}
                      >
                        G{g}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Message Channel & Templates */}
              <div className="flex gap-4">
                <button 
                  onClick={() => setCommChannel('SMS')}
                  className={`flex-1 py-3 rounded-xl flex items-center justify-center font-bold text-xs transition-all border ${
                    commChannel === 'SMS' ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-gray-50 border-gray-100 text-gray-400'
                  }`}
                >
                  <Send className="w-4 h-4 mr-2" /> Somali SMS
                </button>
                <button 
                  onClick={() => setCommChannel('WhatsApp')}
                  className={`flex-1 py-3 rounded-xl flex items-center justify-center font-bold text-xs transition-all border ${
                    commChannel === 'WhatsApp' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-400'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Farriinta (Message Body)</label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Qor farriinta halkan..."
                  className="w-full bg-gray-50 border-gray-100 rounded-3xl p-6 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-600 leading-relaxed"
                />
              </div>

              <button
                onClick={handleSend}
                disabled={!message.trim() || (recipientType === 'single' && !selectedStudentId)}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-50"
              >
                Dir Farriinta <Send className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Templates & Preview */}
          <div className="space-y-8">
            <div className="bg-indigo-900 rounded-[32px] p-8 text-white">
              <h3 className="text-xl font-black mb-6 flex items-center">
                <ShieldAlert className="w-5 h-5 mr-3 text-indigo-300" />
                Templates (Tusaalooyin)
              </h3>
              <div className="space-y-3">
                <button onClick={() => applyTemplate('Attendance')} className="w-full flex items-center p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all text-left group">
                  <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Maqnaansho (Attendance)</p>
                    <p className="text-[10px] text-indigo-300 uppercase tracking-widest">Somali Alert</p>
                  </div>
                </button>
                <button onClick={() => applyTemplate('Fees')} className="w-full flex items-center p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all text-left group">
                  <div className="h-10 w-10 bg-emerald-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Lacagta (Fee Reminder)</p>
                    <p className="text-[10px] text-indigo-300 uppercase tracking-widest">Monthly Fees</p>
                  </div>
                </button>
                <button onClick={() => applyTemplate('Result')} className="w-full flex items-center p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all text-left group">
                  <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Natiijada (Exam Result)</p>
                    <p className="text-[10px] text-indigo-300 uppercase tracking-widest">Exam Publication</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">Live Preview</h3>
              <div className="bg-gray-100 rounded-3xl p-6 relative">
                <div className="flex items-center mb-4">
                  <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">S</div>
                  <div className="ml-3">
                    <p className="text-[10px] font-black text-gray-800 uppercase tracking-tight">Shafici SMS</p>
                    <p className="text-[8px] text-gray-400 font-bold">JUST NOW</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed min-h-[60px]">
                  {message || "Enter a message to see how it looks for parents..."}
                </p>
                <div className="absolute top-2 right-6">
                  <div className="w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-gray-900">Recent Communication</h3>
              <p className="text-sm text-gray-500 font-medium">History of sent notifications.</p>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Search logs..." className="pl-12 pr-6 py-3 bg-gray-50 border-gray-100 rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-600 w-64" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Recipient</th>
                  <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</th>
                  <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Message</th>
                  <th className="px-8 py-4 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Timestamp</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {logs.length > 0 ? logs.map(log => (
                  <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gray-100 rounded-xl flex items-center justify-center mr-4 text-gray-400">
                          <User className="w-5 h-5" />
                        </div>
                        <p className="text-sm font-bold text-gray-900">{log.to}</p>
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className={`px-2.5 py-1 text-[10px] font-black rounded-md uppercase border ${
                        log.type === 'Result' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        log.type === 'Attendance' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <p className="text-sm text-gray-600 font-medium line-clamp-1 max-w-md">{log.message}</p>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase">{log.timestamp}</p>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center opacity-20">
                        <History className="w-16 h-16 mb-4" />
                        <p className="font-black text-lg">No message history available.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationModule;
