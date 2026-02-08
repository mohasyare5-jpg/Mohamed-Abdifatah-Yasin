
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Camera, MapPin, Phone, Home, Save, Trash2, User as UserIcon, Shield, MessageCircle, Facebook, Send as TelegramIcon } from 'lucide-react';

interface AdminProfileProps {
  user: User;
  onUpdateProfile: (updates: Partial<User>) => void;
}

const AdminProfile: React.FC<AdminProfileProps> = ({ user, onUpdateProfile }) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '');
  const [location, setLocation] = useState(user.location || '');
  const [address, setAddress] = useState(user.address || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  
  // New social link states (in a real app, these would come from User or a Settings type)
  const [waLink, setWaLink] = useState('252-63-0000000');
  const [fbLink, setFbLink] = useState('facebook.com/shaficiqardho');
  const [tgLink, setTgLink] = useState('t.me/shaficiqardho');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateProfile({
      name,
      phone,
      location,
      address,
      avatar
    });
    alert('Profile-ka iyo links-ka social media waa la cusboonaysiiyay!');
  };

  const handleDeletePhoto = () => {
    setAvatar('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        {/* Header Cover Area */}
        <div className="h-48 bg-[#0F172A] relative">
          <div className="absolute -bottom-16 left-12 flex items-end">
            <div className="relative group">
              <div className="h-32 w-32 rounded-[32px] bg-white p-1 shadow-2xl">
                {avatar ? (
                  <img src={avatar} alt="Profile" className="h-full w-full object-cover rounded-[28px]" />
                ) : (
                  <div className="h-full w-full bg-indigo-50 rounded-[28px] flex items-center justify-center text-indigo-300">
                    <UserIcon className="w-12 h-12" />
                  </div>
                )}
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-2 right-2 p-2 bg-white rounded-xl shadow-lg border border-gray-100 text-indigo-600 hover:scale-110 transition-transform active:scale-95"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
            <div className="mb-4 ml-6">
              <h2 className="text-2xl font-black text-white drop-shadow-sm">{user.name}</h2>
              <div className="flex items-center text-indigo-100 text-[10px] font-black uppercase tracking-widest mt-1">
                <Shield className="w-3 h-3 mr-2" />
                System Administrator
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="pt-24 pb-12 px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Basic Info */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest border-l-4 border-indigo-600 pl-4">Basic Information</h3>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)}
                    placeholder="252-63-XXXXXX"
                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* School Socials */}
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest border-l-4 border-emerald-500 pl-4">School Presence</h3>
              
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">WhatsApp Official</label>
                <div className="relative">
                  <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input 
                    value={waLink} 
                    onChange={e => setWaLink(e.target.value)}
                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Facebook Page</label>
                <div className="relative">
                  <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                  <input 
                    value={fbLink} 
                    onChange={e => setFbLink(e.target.value)}
                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Telegram Channel</label>
                <div className="relative">
                  <TelegramIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-500" />
                  <input 
                    value={tgLink} 
                    onChange={e => setTgLink(e.target.value)}
                    className="w-full bg-gray-50 border-gray-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between pt-8 border-t border-gray-50">
            <button 
              onClick={handleDeletePhoto}
              className="flex items-center text-red-500 font-bold text-sm hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Reset Photo
            </button>
            <button 
              onClick={handleSave}
              className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] flex items-center"
            >
              <Save className="w-5 h-5 mr-3" />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
