
import React, { useState } from 'react';
import { PaymentRecord, Student } from '../types';
import { DollarSign, Wallet, History, Smartphone, CheckCircle2, Search, CreditCard, ShieldCheck, Pencil, Trash2, X, AlertCircle } from 'lucide-react';

interface FinanceModuleProps {
  payments: PaymentRecord[];
  students: Student[];
  onProcessPayment?: (payment: Omit<PaymentRecord, 'id'>) => void;
  onUpdatePayment?: (id: string, updates: Partial<PaymentRecord>) => void;
  onDeletePayment?: (id: string) => void;
  isAdmin?: boolean;
}

const FinanceModule: React.FC<FinanceModuleProps> = ({ 
  payments, 
  students, 
  onProcessPayment, 
  onUpdatePayment, 
  onDeletePayment,
  isAdmin 
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [amount, setAmount] = useState('45');
  const [selectedMethod, setSelectedMethod] = useState<'EVC Plus' | 'Sahal' | '090' | 'Cash'>('EVC Plus');
  const [description, setDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<PaymentRecord | null>(null);

  const paymentMethods = [
    { id: 'EVC Plus', label: 'EVC Plus', color: 'indigo', icon: Smartphone, provider: 'Hormuud' },
    { id: 'Sahal', label: 'Sahal', color: 'blue', icon: CreditCard, provider: 'Golis' },
    { id: '090', label: '090 Payment', color: 'teal', icon: ShieldCheck, provider: 'Premier' },
  ];

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    setIsProcessing(true);
    // Simulate Gateway delay
    setTimeout(() => {
      if (onProcessPayment) {
        onProcessPayment({
          studentId: selectedStudentId,
          amount: Number(amount),
          date: new Date().toISOString().split('T')[0],
          method: selectedMethod as any,
          status: 'Completed',
          description: description || `Bixinta bisha ${new Date().toLocaleString('default', { month: 'long' })} via ${selectedMethod}`
        });
      }
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      setPhoneNumber('');
      setSelectedStudentId('');
      setDescription('');
    }, 1500);
  };

  const handleOpenEdit = (payment: PaymentRecord) => {
    setEditingPayment(payment);
    setIsEditModalOpen(true);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPayment || !onUpdatePayment) return;

    onUpdatePayment(editingPayment.id, {
      studentId: editingPayment.studentId,
      amount: editingPayment.amount,
      method: editingPayment.method,
      description: editingPayment.description,
      status: editingPayment.status,
      date: editingPayment.date
    });
    setIsEditModalOpen(false);
    setEditingPayment(null);
  };

  const filteredPayments = payments.filter(p => 
    p.studentId.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.date.includes(searchTerm)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Payment Portal Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 h-full">
            <div className="mb-10">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Payment Portal</h3>
              <p className="text-sm text-slate-400 font-medium mt-1">Select your preferred mobile wallet.</p>
            </div>

            {/* Method Selector */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isActive = selectedMethod === method.id;
                const colorMap: Record<string, string> = {
                  indigo: isActive ? 'bg-indigo-600 text-white shadow-indigo-100' : 'bg-indigo-50 text-indigo-400',
                  blue: isActive ? 'bg-blue-600 text-white shadow-blue-100' : 'bg-blue-50 text-blue-400',
                  teal: isActive ? 'bg-teal-600 text-white shadow-teal-100' : 'bg-teal-50 text-teal-400',
                };
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethod(method.id as any)}
                    className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all border-2 ${
                      isActive ? 'border-transparent scale-105 shadow-xl' : 'border-slate-50 bg-slate-50/50 grayscale opacity-60 hover:grayscale-0 hover:opacity-100'
                    }`}
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${colorMap[method.color]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest">{method.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handlePay} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Ardayga (Select Student)</label>
                <select 
                  required
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                >
                  <option value="">-- Choose Student --</option>
                  {students.map(s => <option key={s.id} value={s.studentId}>{s.name} ({s.studentId})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Telefoonka ({selectedMethod})</label>
                <div className="relative">
                  <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-black tracking-widest ${
                    selectedMethod === '090' ? 'text-teal-600' : selectedMethod === 'Sahal' ? 'text-blue-600' : 'text-indigo-600'
                  }`}>+252</div>
                  <input 
                    required={selectedMethod !== 'Cash'}
                    type="tel"
                    placeholder="63XXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl pl-16 pr-4 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Description (Faahfaahin)</label>
                <input 
                  type="text"
                  placeholder="e.g. March 2024 Fees"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>

              <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex justify-between items-center group hover:bg-white hover:shadow-lg transition-all">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Payment Amount</p>
                  <div className="flex items-center">
                    <span className="text-2xl font-black text-slate-900 tracking-tighter">$</span>
                    <input 
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent border-none text-2xl font-black text-slate-900 tracking-tighter w-24 focus:ring-0"
                    />
                  </div>
                </div>
                <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <DollarSign className="w-6 h-6 text-indigo-500" />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className={`w-full py-5 rounded-3xl font-black text-white text-lg transition-all shadow-2xl flex items-center justify-center relative overflow-hidden group ${
                  isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100 active:scale-[0.98]'
                }`}
              >
                {!isProcessing && <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>}
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-6 w-6 mr-3 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Waa la xaqiijinayaa...
                  </>
                ) : (
                  'Bixi Hadda (Pay Now)'
                )}
              </button>
            </form>

            {showSuccess && (
              <div className="mt-6 p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center animate-bounce shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 mr-4" />
                <div>
                  <p className="text-sm font-black text-emerald-900 uppercase tracking-tight">Success!</p>
                  <p className="text-xs font-bold text-emerald-700 opacity-80">Payment received via {selectedMethod}.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 h-full flex flex-col overflow-hidden">
            <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Transaction History</h3>
                <p className="text-sm text-slate-400 font-medium mt-1">View all recent student fee payments.</p>
              </div>
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  placeholder="Search by student or date..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border-slate-100 rounded-2xl text-[11px] font-black uppercase tracking-widest outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-4">
              {filteredPayments.length > 0 ? filteredPayments.map((p, idx) => (
                <div key={p.id} className="flex items-center justify-between p-6 bg-white border border-slate-50 rounded-[2.5rem] hover:shadow-xl hover:shadow-slate-100/50 hover:border-indigo-100/50 transition-all group animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                  <div className="flex items-center space-x-5">
                    <div className={`h-14 w-14 rounded-2xl flex items-center justify-center font-black transform transition-transform group-hover:rotate-12 ${
                      p.method === 'EVC Plus' ? 'bg-indigo-50 text-indigo-600' : 
                      p.method === 'Sahal' ? 'bg-blue-50 text-blue-600' : 
                      p.method === '090' ? 'bg-teal-50 text-teal-600' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Smartphone className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-900 tracking-tight">{p.description}</p>
                      <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 space-x-3">
                        <span className="bg-slate-50 px-2 py-0.5 rounded-md">ID: {p.studentId}</span>
                        <span className="flex items-center"><History className="w-3 h-3 mr-1" /> {p.date}</span>
                        <span className={`px-2 py-0.5 rounded-md ${
                          p.method === 'EVC Plus' ? 'bg-indigo-50 text-indigo-600' : 
                          p.method === 'Sahal' ? 'bg-blue-50 text-blue-600' : 
                          p.method === '090' ? 'bg-teal-50 text-teal-600' : 'bg-slate-100 text-slate-600'
                        }`}>via {p.method}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <p className="text-2xl font-black text-slate-900 tracking-tighter">${p.amount.toFixed(2)}</p>
                      <span className="inline-flex items-center px-3 py-1 mt-1.5 rounded-xl bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest border border-emerald-100/50">
                        {p.status}
                      </span>
                    </div>
                    {isAdmin && (
                      <div className="flex items-center space-x-2 border-l border-slate-100 pl-4">
                        <button 
                          onClick={() => handleOpenEdit(p)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => onDeletePayment?.(p.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )) : (
                <div className="h-full flex flex-col items-center justify-center py-20">
                  <div className="h-24 w-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-6 opacity-20">
                    <Wallet className="w-12 h-12 text-slate-400" />
                  </div>
                  <p className="font-black text-slate-300 uppercase tracking-[0.2em]">No transactions recorded</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Payment Modal */}
      {isEditModalOpen && editingPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay animate-fade-in">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden transform transition-all scale-100 animate-scale-in">
            <div className="bg-indigo-600 p-8 flex justify-between items-center text-white relative">
              <div className="flex items-center relative z-10">
                <div className="h-12 w-12 bg-white/20 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-md">
                  <DollarSign className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">Wax ka bedel Lacag-bixinta</h3>
                  <p className="text-indigo-200 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Diiwaanka Maaliyadda</p>
                </div>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="hover:bg-white/20 p-2.5 rounded-2xl transition-all relative z-10">
                <X className="w-6 h-6" />
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            </div>
            
            <form onSubmit={handleUpdate} className="p-10 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Ardayga (ID)</label>
                <input 
                  required
                  value={editingPayment.studentId}
                  onChange={(e) => setEditingPayment({...editingPayment, studentId: e.target.value})}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  readOnly={!isAdmin}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Lacagta (USD)</label>
                  <input 
                    required
                    type="number"
                    value={editingPayment.amount}
                    onChange={(e) => setEditingPayment({...editingPayment, amount: Number(e.target.value)})}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Taariikhda</label>
                  <input 
                    required
                    type="date"
                    value={editingPayment.date}
                    onChange={(e) => setEditingPayment({...editingPayment, date: e.target.value})}
                    className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Habka Bixinta (Method)</label>
                <select 
                  value={editingPayment.method}
                  onChange={(e) => setEditingPayment({...editingPayment, method: e.target.value as any})}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="EVC Plus">EVC Plus</option>
                  <option value="Sahal">Sahal</option>
                  <option value="090">090 Payment</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-2">Faahfaahinta (Description)</label>
                <input 
                  required
                  value={editingPayment.description}
                  onChange={(e) => setEditingPayment({...editingPayment, description: e.target.value})}
                  className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>

              <div className="pt-4 flex space-x-4">
                <button 
                  type="button" 
                  onClick={() => setIsEditModalOpen(false)} 
                  className="flex-1 py-4.5 text-slate-400 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 rounded-3xl transition-colors"
                >
                  Ka Noqo
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-4.5 bg-indigo-600 text-white rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98]"
                >
                  Keydi Isbedelka
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceModule;
