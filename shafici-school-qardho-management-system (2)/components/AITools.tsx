
import React, { useState } from 'react';
import { analyzeStudentPerformance, generateExamQuestions, generateLessonPlan, generateSchoolDocument } from '../services/geminiService';
import { Student, ExamResult, SavedAIContent } from '../types';
import { BrainCircuit, BookOpen, GraduationCap, Copy, Wand2, Sparkles, Layout, FileText, ShieldCheck, Archive, Trash2, Pencil, X, Save, Search, Download } from 'lucide-react';

interface AIToolsProps {
  students: Student[];
  results: ExamResult[];
  archive: SavedAIContent[];
  onSaveToArchive: (content: Omit<SavedAIContent, 'id' | 'createdAt' | 'createdBy'>) => void;
  onUpdateArchive: (id: string, updates: Partial<SavedAIContent>) => void;
  onDeleteArchive: (id: string) => void;
}

const AITools: React.FC<AIToolsProps> = ({ 
  students, 
  results, 
  archive, 
  onSaveToArchive, 
  onUpdateArchive, 
  onDeleteArchive 
}) => {
  const [activeTab, setActiveTab] = useState<'analyzer' | 'assistant' | 'lesson' | 'docs' | 'archive'>('analyzer');
  const [loading, setLoading] = useState(false);
  const [archiveSearch, setArchiveSearch] = useState('');
  
  // Analyzer state
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  
  // Exam state
  const [examSubject, setExamSubject] = useState('');
  const [examGrade, setExamGrade] = useState(1);
  const [examTopic, setExamTopic] = useState('');
  const [examResultText, setExamResultText] = useState('');

  // Lesson state
  const [lessonSubject, setLessonSubject] = useState('');
  const [lessonGrade, setLessonGrade] = useState(1);
  const [lessonTopic, setLessonTopic] = useState('');
  const [lessonDuration, setLessonDuration] = useState('45 minutes');
  const [lessonResultText, setLessonResultText] = useState('');

  // Document Assistant state
  const [docType, setDocType] = useState('Announcement');
  const [docDetails, setDocDetails] = useState('');
  const [docResultText, setDocResultText] = useState('');

  // Edit Modal State
  const [editingContent, setEditingContent] = useState<SavedAIContent | null>(null);

  const handleAnalyze = async () => {
    if (!selectedStudentId) return;
    setLoading(true);
    const student = students.find(s => s.id === selectedStudentId);
    const studentResults = results.filter(r => r.studentId === student?.studentId);
    if (student) {
      const res = await analyzeStudentPerformance(student, studentResults);
      setAnalysisResult(res || '');
    }
    setLoading(false);
  };

  const handleGenerateExam = async () => {
    if (!examSubject || !examTopic) return;
    setLoading(true);
    const res = await generateExamQuestions(examSubject, examGrade, examTopic);
    setExamResultText(res || '');
    setLoading(false);
  };

  const handleGenerateLesson = async () => {
    if (!lessonSubject || !lessonTopic) return;
    setLoading(true);
    const res = await generateLessonPlan(lessonSubject, lessonGrade, lessonTopic, lessonDuration);
    setLessonResultText(res || '');
    setLoading(false);
  };

  const handleGenerateDoc = async () => {
    if (!docDetails) return;
    setLoading(true);
    const res = await generateSchoolDocument(docType, docDetails);
    setDocResultText(res || '');
    setLoading(false);
  };

  const handleSave = (type: SavedAIContent['type'], content: string, title: string, metadata: any) => {
    onSaveToArchive({
      type,
      content,
      title,
      metadata
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Natiijada waa la guriyay! (Copied to clipboard)');
  };

  const tabs = [
    { id: 'analyzer' as const, label: 'Performance', icon: BrainCircuit, color: 'indigo' },
    { id: 'assistant' as const, label: 'Exams', icon: Wand2, color: 'blue' },
    { id: 'lesson' as const, label: 'Lessons', icon: BookOpen, color: 'emerald' },
    { id: 'docs' as const, label: 'Documents', icon: FileText, color: 'rose' },
    { id: 'archive' as const, label: 'Archive', icon: Archive, color: 'amber' },
  ];

  const filteredArchive = archive.filter(item => 
    item.title.toLowerCase().includes(archiveSearch.toLowerCase()) ||
    item.content.toLowerCase().includes(archiveSearch.toLowerCase())
  );

  const PoweredBy = () => (
    <div className="mt-6 flex items-center justify-center space-x-2 border-t border-gray-100 pt-4">
      <ShieldCheck className="w-4 h-4 text-emerald-500" />
      <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Powered by Shafici School Qardho AI Assistance</span>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Navigation Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-sm max-w-4xl overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center py-3.5 px-6 rounded-xl transition-all font-black text-xs uppercase tracking-widest whitespace-nowrap ${
              activeTab === tab.id 
                ? `bg-${tab.color === 'rose' ? 'rose-600' : tab.color === 'amber' ? 'amber-500' : tab.color + '-600'} text-white shadow-lg shadow-${tab.color}-100` 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
          >
            <tab.icon className={`w-4 h-4 mr-2 ${activeTab === tab.id ? 'text-white' : ''}`} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'analyzer' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <div className="max-w-xl">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Performance Analyzer</h3>
            <p className="text-gray-500 font-medium mb-8">AI-driven insights into student strengths and areas for improvement.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Select Student</label>
                <select 
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                >
                  <option value="">Choose a student...</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.studentId})</option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={loading || !selectedStudentId}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-50"
              >
                {loading ? (
                  <><Sparkles className="animate-pulse w-5 h-5 mr-3" /> Analyzing Data...</>
                ) : (
                  <>Generate AI Insights</>
                )}
              </button>
            </div>
          </div>

          {analysisResult && (
            <div className="mt-12 p-8 bg-indigo-50/50 rounded-[32px] border border-indigo-100 relative group animate-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-6 right-6 flex space-x-2">
                <button 
                  onClick={() => handleSave('Analysis', analysisResult, `Analysis: ${students.find(s=>s.id===selectedStudentId)?.name}`, { studentId: selectedStudentId })}
                  className="p-3 bg-white border border-indigo-100 rounded-xl hover:bg-indigo-50 transition shadow-sm text-indigo-600"
                  title="Save to Archive"
                >
                  <Archive className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => copyToClipboard(analysisResult)}
                  className="p-3 bg-white border border-indigo-100 rounded-xl hover:bg-indigo-50 transition shadow-sm text-indigo-600"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="prose prose-indigo max-w-none whitespace-pre-wrap text-sm leading-relaxed text-gray-800 font-medium">
                {analysisResult}
              </div>
              <PoweredBy />
            </div>
          )}
        </div>
      )}

      {activeTab === 'assistant' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Exam Assistant</h3>
            <p className="text-gray-500 font-medium mb-8">Generate high-quality exam questions based on specific topics.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Subject</label>
                <input 
                  type="text"
                  placeholder="e.g. Science"
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  value={examSubject}
                  onChange={(e) => setExamSubject(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Grade</label>
                <select 
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold"
                  value={examGrade}
                  onChange={(e) => setExamGrade(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(g => <option key={g} value={g}>Grade {g}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Topic</label>
                <input 
                  type="text"
                  placeholder="e.g. Human Anatomy"
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  value={examTopic}
                  onChange={(e) => setExamTopic(e.target.value)}
                />
              </div>
            </div>
            <button
              onClick={handleGenerateExam}
              disabled={loading || !examSubject || !examTopic}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <><Sparkles className="animate-pulse w-5 h-5 mr-3" /> Designing Exam...</>
              ) : (
                <>Create Question Paper</>
              )}
            </button>
          </div>

          {examResultText && (
            <div className="mt-12 p-8 bg-gray-50 rounded-[32px] border border-gray-200 relative group animate-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-6 right-6 flex space-x-2">
                <button 
                  onClick={() => handleSave('Exam', examResultText, `${examSubject} Exam - G${examGrade}`, { subject: examSubject, grade: examGrade })}
                  className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition shadow-sm text-blue-600"
                >
                  <Archive className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => copyToClipboard(examResultText)}
                  className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition shadow-sm text-gray-600"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="font-mono text-sm whitespace-pre-wrap text-gray-800 leading-relaxed">
                {examResultText}
              </div>
              <PoweredBy />
            </div>
          )}
        </div>
      )}

      {activeTab === 'lesson' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-black text-gray-900 mb-2">AI Lesson Planner</h3>
            <p className="text-gray-500 font-medium mb-8">Generate comprehensive, structured lesson plans in seconds.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Subject</label>
                <input 
                  type="text"
                  placeholder="e.g. Mathematics"
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={lessonSubject}
                  onChange={(e) => setLessonSubject(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Grade Level</label>
                <select 
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold"
                  value={lessonGrade}
                  onChange={(e) => setLessonGrade(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(g => <option key={g} value={g}>Grade {g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Topic</label>
                <input 
                  type="text"
                  placeholder="e.g. Multiplication & Division"
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={lessonTopic}
                  onChange={(e) => setLessonTopic(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Duration</label>
                <input 
                  type="text"
                  placeholder="e.g. 45 minutes"
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={lessonDuration}
                  onChange={(e) => setLessonDuration(e.target.value)}
                />
              </div>
            </div>
            <button
              onClick={handleGenerateLesson}
              disabled={loading || !lessonSubject || !lessonTopic}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? (
                <><Sparkles className="animate-pulse w-5 h-5 mr-3" /> Writing Lesson Plan...</>
              ) : (
                <>Generate Lesson Plan</>
              )}
            </button>
          </div>

          {lessonResultText && (
            <div className="mt-12 p-8 bg-emerald-50/30 rounded-[32px] border border-emerald-100 relative group animate-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-6 right-6 flex space-x-2">
                <button 
                  onClick={() => handleSave('Lesson Plan', lessonResultText, `${lessonSubject} Lesson - G${lessonGrade}`, { subject: lessonSubject, grade: lessonGrade })}
                  className="p-3 bg-white border border-emerald-100 rounded-xl hover:bg-emerald-50 transition shadow-sm text-emerald-600"
                >
                  <Archive className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => copyToClipboard(lessonResultText)}
                  className="p-3 bg-white border border-emerald-100 rounded-xl hover:bg-emerald-50 transition shadow-sm text-emerald-600"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="prose prose-emerald max-w-none whitespace-pre-wrap text-sm leading-relaxed text-gray-800 font-medium">
                {lessonResultText}
              </div>
              <PoweredBy />
            </div>
          )}
        </div>
      )}

      {activeTab === 'docs' && (
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Document Assistant</h3>
            <p className="text-gray-500 font-medium mb-8">Generate formal school announcements, permission slips, or certificates.</p>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Document Type</label>
                <select 
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold"
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                >
                  <option value="Announcement">School Announcement (Somali/English)</option>
                  <option value="Permission Slip">Student Permission Slip</option>
                  <option value="Certificate">Achievement Certificate Text</option>
                  <option value="Invitation">Parent Meeting Invitation</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Provide Specific Details</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="e.g. Parent meeting on Sunday morning at 8 AM to discuss Term 1 results."
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-rose-500 outline-none"
                  value={docDetails}
                  onChange={(e) => setDocDetails(e.target.value)}
                />
              </div>
            </div>
            <button
              onClick={handleGenerateDoc}
              disabled={loading || !docDetails}
              className="w-full bg-rose-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-rose-100 hover:bg-rose-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? (
                <><Sparkles className="animate-pulse w-5 h-5 mr-3" /> Drafting Document...</>
              ) : (
                <>Generate Official Document</>
              )}
            </button>
          </div>

          {docResultText && (
            <div className="mt-12 p-8 bg-rose-50/30 rounded-[32px] border border-rose-100 relative group animate-in slide-in-from-bottom-4 duration-500">
              <div className="absolute top-6 right-6 flex space-x-2">
                <button 
                  onClick={() => handleSave('Document', docResultText, `${docType} - ${new Date().toLocaleDateString()}`, { docType })}
                  className="p-3 bg-white border border-rose-100 rounded-xl hover:bg-rose-50 transition shadow-sm text-rose-600"
                >
                  <Archive className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => copyToClipboard(docResultText)}
                  className="p-3 bg-white border border-rose-100 rounded-xl hover:bg-rose-50 transition shadow-sm text-rose-600"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="prose prose-rose max-w-none whitespace-pre-wrap text-sm leading-relaxed text-gray-800 font-medium">
                {docResultText}
              </div>
              <PoweredBy />
            </div>
          )}
        </div>
      )}

      {activeTab === 'archive' && (
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">AI Archive Library</h3>
                <p className="text-sm text-gray-500 font-medium">Manage and edit all saved AI-generated materials.</p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Search archive..."
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-gray-100 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArchive.length > 0 ? filteredArchive.map((item) => (
                <div key={item.id} className="bg-white border border-gray-100 rounded-[2rem] p-6 hover:shadow-xl hover:shadow-gray-100/50 transition-all group flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${
                      item.type === 'Exam' ? 'bg-blue-600 shadow-blue-100' :
                      item.type === 'Lesson Plan' ? 'bg-emerald-600 shadow-emerald-100' :
                      item.type === 'Analysis' ? 'bg-indigo-600 shadow-indigo-100' : 'bg-rose-600 shadow-rose-100'
                    }`}>
                      {item.type === 'Exam' ? <Wand2 className="w-6 h-6" /> :
                       item.type === 'Lesson Plan' ? <BookOpen className="w-6 h-6" /> :
                       item.type === 'Analysis' ? <BrainCircuit className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                    </div>
                    <div className="flex space-x-1">
                      <button 
                        onClick={() => setEditingContent(item)}
                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDeleteArchive(item.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-lg font-black text-gray-900 tracking-tight mb-2 truncate" title={item.title}>{item.title}</h4>
                  <p className="text-xs text-gray-500 font-medium line-clamp-3 mb-6 flex-1">{item.content}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{new Date(item.createdAt).toLocaleDateString()}</span>
                    <button 
                      onClick={() => copyToClipboard(item.content)}
                      className="text-indigo-600 font-black text-[10px] uppercase tracking-widest flex items-center hover:translate-x-1 transition-transform"
                    >
                      <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy
                    </button>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 text-center flex flex-col items-center">
                  <div className="h-20 w-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mb-6 opacity-20">
                    <Archive className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-400 font-black uppercase tracking-widest">Archive-ka waa madhan yahay</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Content Modal */}
      {editingContent && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-all scale-100 animate-scale-in flex flex-col">
            <div className="bg-[#0F172A] p-8 flex justify-between items-center text-white shrink-0 relative">
              <div className="flex items-center relative z-10">
                <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-md">
                  <Pencil className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Wax ka bedel Document-ka</h3>
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Shafici Qardho Intelligence</p>
                </div>
              </div>
              <button onClick={() => setEditingContent(null)} className="hover:bg-white/10 p-2.5 rounded-2xl transition-all relative z-10">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-10 space-y-6 overflow-y-auto flex-1">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Document Title</label>
                <input 
                  value={editingContent.title}
                  onChange={(e) => setEditingContent({...editingContent, title: e.target.value})}
                  className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Generated Content (Markdown)</label>
                <textarea 
                  rows={15}
                  value={editingContent.content}
                  onChange={(e) => setEditingContent({...editingContent, content: e.target.value})}
                  className="w-full bg-gray-50 border-gray-100 rounded-[2rem] p-8 text-sm font-medium leading-relaxed font-mono outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="p-8 bg-gray-50 border-t border-gray-100 flex space-x-4 shrink-0">
              <button 
                type="button" 
                onClick={() => setEditingContent(null)} 
                className="flex-1 py-4.5 text-gray-400 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-gray-100 rounded-3xl transition-colors"
              >
                Ka Noqo
              </button>
              <button 
                onClick={() => {
                  onUpdateArchive(editingContent.id, { 
                    title: editingContent.title, 
                    content: editingContent.content 
                  });
                  setEditingContent(null);
                }}
                className="flex-[2] py-4.5 bg-indigo-600 text-white rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Keydi Isbedelka
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AITools;
