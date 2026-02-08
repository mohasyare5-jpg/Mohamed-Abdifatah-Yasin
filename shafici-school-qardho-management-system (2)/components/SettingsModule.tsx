
import React, { useState } from 'react';
import { AppTheme, SchoolSettings } from '../types';
import { Palette, Globe, ShieldCheck, Save, MessageCircle, Facebook, Send as TelegramIcon, Check, Settings as SettingsIcon, Layout as LayoutIcon, Type } from 'lucide-react';

interface SettingsModuleProps {
  currentTheme: AppTheme;
  schoolSettings: SchoolSettings;
  onUpdateTheme: (theme: AppTheme) => void;
  onUpdateSchool: (settings: SchoolSettings) => void;
}

const THEMES: AppTheme[] = [
  { id: 'indigo', name: 'Shafici Indigo', primary: '#4f46e5', secondary: '#818cf8', accent: '#6366f1' },
  { id: 'emerald', name: 'Forest Emerald', primary: '#059669', secondary: '#34d399', accent: '#10b981' },
  { id: 'ocean', name: 'Ocean Breeze', primary: '#0284c7', secondary: '#38bdf8', accent: '#0ea5e9' },
  { id: 'rose', name: 'Royal Rose', primary: '#e11d48', secondary: '#fb7185', accent: '#f43f5e' },
  { id: 'amber', name: 'Golden Amber', primary: '#d97706', secondary: '#fbbf24', accent: '#f59e0b' },
  { id: 'midnight', name: 'Midnight Slate', primary: '#334155', secondary: '#64748b', accent: '#475569' },
];

const FONTS = [
  { id: 'jakarta', name: 'Jakarta Sans (Modern)', value: "'Plus Jakarta Sans', sans-serif" },
  { id: 'inter', name: 'Inter (Professional)', value: "'Inter', sans-serif" },
  { id: 'poppins', name: 'Poppins (Friendly)', value: "'Poppins', sans-serif" },
  { id: 'outfit', name: 'Outfit (Stylish)', value: "'Outfit', sans-serif" },
  { id: 'montserrat', name: 'Montserrat (Classic)', value: "'Montserrat', sans-serif" },
];

const SettingsModule: React.FC<SettingsModuleProps> = ({ currentTheme, schoolSettings, onUpdateTheme, onUpdateSchool }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'appearance' | 'social'>('general');
  const [tempSchool, setTempSchool] = useState<SchoolSettings>(schoolSettings);

  const handleSaveSchool = () => {
    onUpdateSchool(tempSchool);
    alert('Habaynta Dugsiga waa la keydiyay!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Sidebar Tabs */}
        <div className="md:w-64 space-y-2">
          {[
            { id: 'general', label: 'General Identity', icon: Globe },
            { id: 'appearance', label: 'Theme & Typography', icon: Palette },
            { id: 'social', label: 'Social Platforms', icon: MessageCircle },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-white text-slate-400 hover:text-slate-600 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              <tab.icon className="w-5 h-5 mr-3" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Content Panel */}
        <div className="flex-1 bg-white rounded-[40px] shadow-sm border border-slate-100 p-10">
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">School Identity</h3>
                <p className="text-sm text-slate-400 font-medium">Update the official brand information of the school.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">School Name</label>
                  <input 
                    value={tempSchool.name}
                    onChange={e => setTempSchool({...tempSchool, name: e.target.value})}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">School Motto</label>
                  <input 
                    value={tempSchool.motto}
                    onChange={e => setTempSchool({...tempSchool, motto: e.target.value})}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                    placeholder="e.g. Knowledge is Power"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Location (District/City)</label>
                  <input 
                    value={tempSchool.location}
                    onChange={e => setTempSchool({...tempSchool, location: e.target.value})}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
              </div>

              <button 
                onClick={handleSaveSchool}
                className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Update Identity
              </button>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-12 animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Visual Themes</h3>
                  <p className="text-sm text-slate-400 font-medium">Change the global interface colors of the management system.</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {THEMES.map(theme => (
                    <button
                      key={theme.id}
                      onClick={() => onUpdateTheme(theme)}
                      className={`relative p-6 rounded-[2.5rem] border-2 transition-all flex flex-col items-center group ${
                        currentTheme.id === theme.id 
                          ? 'border-indigo-600 bg-indigo-50/20' 
                          : 'border-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <div 
                        className="w-16 h-16 rounded-[2rem] shadow-lg mb-4 transform transition-transform group-hover:scale-110"
                        style={{ backgroundColor: theme.primary }}
                      ></div>
                      <span className="text-xs font-black text-slate-800 tracking-tight">{theme.name}</span>
                      <div className="flex gap-1 mt-2">
                        <div className="w-3 h-1 rounded-full" style={{ backgroundColor: theme.primary }}></div>
                        <div className="w-3 h-1 rounded-full" style={{ backgroundColor: theme.secondary }}></div>
                        <div className="w-3 h-1 rounded-full" style={{ backgroundColor: theme.accent }}></div>
                      </div>
                      {currentTheme.id === theme.id && (
                        <div className="absolute top-4 right-4 bg-indigo-600 text-white p-1 rounded-full shadow-lg">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2 flex items-center">
                    <Type className="w-6 h-6 mr-3 text-indigo-600" />
                    Typography Style
                  </h3>
                  <p className="text-sm text-slate-400 font-medium">Choose a font family that fits your school's brand personality.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FONTS.map(font => (
                    <button
                      key={font.id}
                      onClick={() => setTempSchool({...tempSchool, fontFamily: font.value})}
                      className={`p-5 rounded-3xl border-2 transition-all text-left flex items-center justify-between group ${
                        tempSchool.fontFamily === font.value 
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-lg shadow-indigo-100/50' 
                          : 'border-slate-50 hover:border-slate-200 bg-slate-50/30'
                      }`}
                      style={{ fontFamily: font.value }}
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{font.name}</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-1">Abc 123</p>
                      </div>
                      {tempSchool.fontFamily === font.value && (
                        <Check className="w-4 h-4 text-indigo-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-slate-50 flex justify-between items-center">
                <div className="flex items-center space-x-4 max-w-md">
                  <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                    <LayoutIcon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-400">Changing these styles will update all modules, charts, and AI elements instantly across the entire platform.</p>
                </div>
                <button 
                  onClick={handleSaveSchool}
                  className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center shrink-0"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Visual Styles
                </button>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Social Connect</h3>
                <p className="text-sm text-slate-400 font-medium">Manage the links used for automated WhatsApp messaging and sidebar access.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">WhatsApp Official Number</label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                    <input 
                      value={tempSchool.social.whatsapp}
                      onChange={e => setTempSchool({...tempSchool, social: {...tempSchool.social, whatsapp: e.target.value}})}
                      className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Facebook Page URL</label>
                  <div className="relative">
                    <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                    <input 
                      value={tempSchool.social.facebook}
                      onChange={e => setTempSchool({...tempSchool, social: {...tempSchool.social, facebook: e.target.value}})}
                      className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Telegram Channel URL</label>
                  <div className="relative">
                    <TelegramIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-500" />
                    <input 
                      value={tempSchool.social.telegram}
                      onChange={e => setTempSchool({...tempSchool, social: {...tempSchool.social, telegram: e.target.value}})}
                      className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleSaveSchool}
                className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Social Links
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsModule;
