
import React, { useState } from 'react';
import { CalendarEvent } from '../types';
import { Calendar as CalendarIcon, Plus, X, Tag, Info } from 'lucide-react';

interface CalendarModuleProps {
  events: CalendarEvent[];
  isAdmin: boolean;
  onAddEvent?: (event: Omit<CalendarEvent, 'id'>) => void;
}

const CalendarModule: React.FC<CalendarModuleProps> = ({ events, isAdmin, onAddEvent }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState<'Holiday' | 'Exam' | 'Event' | 'Meeting'>('Event');
  const [description, setDescription] = useState('');

  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Holiday': return 'bg-red-50 text-red-600 border-red-100';
      case 'Exam': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'Event': return 'bg-green-50 text-green-600 border-green-100';
      case 'Meeting': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddEvent) {
      onAddEvent({ title, date, category, description });
      setIsModalOpen(false);
      setTitle('');
      setDate('');
      setDescription('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-900">School Calendar</h3>
          <p className="text-sm text-gray-500 font-medium">Upcoming events and important dates</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Event
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedEvents.map(event => (
          <div key={event.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 rounded-2xl bg-gray-50 flex flex-col items-center justify-center border border-gray-100">
                <span className="text-[10px] font-black uppercase text-gray-400 leading-none">
                  {new Date(event.date).toLocaleString('default', { month: 'short' })}
                </span>
                <span className="text-xl font-black text-indigo-600 leading-none mt-1">
                  {new Date(event.date).getDate()}
                </span>
              </div>
              <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${getCategoryColor(event.category)}`}>
                {event.category}
              </span>
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{event.title}</h4>
            <p className="text-sm text-gray-500 leading-relaxed font-medium mb-4">
              {event.description || 'No additional details provided for this event.'}
            </p>
            <div className="pt-4 border-t border-gray-50 flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <CalendarIcon className="w-3.5 h-3.5 mr-2" />
              {new Date(event.date).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-indigo-600 p-8 flex justify-between items-center text-white">
              <div className="flex items-center">
                <CalendarIcon className="w-8 h-8 mr-4" />
                <h3 className="text-2xl font-black tracking-tight">Add Event</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Event Title</label>
                <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all" placeholder="e.g. End of Term Celebration" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value as any)} className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none">
                    <option value="Event">Event</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Exam">Exam</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Date</label>
                  <input required type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Description</label>
                <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none" placeholder="More details..." />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]">
                Save to Calendar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarModule;
