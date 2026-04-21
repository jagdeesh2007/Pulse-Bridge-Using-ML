
import React, { useState } from 'react';
import { Hospital, Lock, CheckCircle2, Loader2, Activity, MapPin, ClipboardList, LogOut } from 'lucide-react';

const HospitalPortal: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('pb_hospital_session') === 'true';
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ id: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock validation
    setTimeout(() => {
      if (formData.id.length < 3 || formData.password.length < 3) {
        setError('Invalid credentials. Please use valid Hospital ID and password.');
        setLoading(false);
        return;
      }

      localStorage.setItem('pb_hospital_session', 'true');
      setIsLoggedIn(true);
      setLoading(false);
    }, 1200);
  };

  const handleLogout = () => {
    localStorage.removeItem('pb_hospital_session');
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 md:p-12 animate-in fade-in duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700">
                <Hospital size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">City General Hospital</h1>
                <p className="text-xs text-gray-500 font-medium">Partner ID: PB-HOSP-9921</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-red-500 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm active:scale-95"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Activity className="text-red-500" />
                <h3 className="font-bold text-blue-900">Active Requests</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-red-700 uppercase">Urgent</span>
                    <span className="text-[10px] text-gray-400">2 mins ago</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800">O+ Blood Needed</p>
                  <p className="text-xs text-gray-500">Surgery Unit - 4 Units</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-blue-700 uppercase">Scheduled</span>
                    <span className="text-[10px] text-gray-400">1 hour ago</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800">Kidney Transplant</p>
                  <p className="text-xs text-gray-500">Patient ID: #TX-442</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-blue-500" />
                <h3 className="font-bold text-blue-900">Incoming Deliveries</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-emerald-700 uppercase">In Transit</span>
                    <span className="text-[10px] text-gray-400">ETA: 15 mins</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800">Liver (Match #PZ-991)</p>
                  <p className="text-xs text-gray-500">From: Regional Organ Center</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <ClipboardList className="text-amber-500" />
                <h3 className="font-bold text-blue-900">Inventory Status</h3>
              </div>
              <div className="space-y-3">
                {['A+', 'B+', 'O+', 'AB+'].map(group => (
                  <div key={group} className="flex justify-between items-center p-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm font-bold text-gray-700">{group}</span>
                    <span className="text-sm font-medium text-blue-600">12 Units</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full animate-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 mb-6">
            <Hospital size={32} />
          </div>
          <h1 className="text-2xl font-extrabold text-blue-900 mb-3">PulseBridge Hospital Partner Portal</h1>
          <p className="text-center text-gray-500 text-sm leading-relaxed">
            This is a secure portal for registered hospital partners to manage organ and blood requests, track deliveries, and coordinate with organ centers.
          </p>
        </div>

        <div className="bg-blue-50/30 p-8 rounded-2xl border border-blue-100">
          <h3 className="text-center font-bold text-blue-800 mb-6">Secure Login</h3>
          
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-medium rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
              <Activity size={14} />
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="relative">
              <input 
                type="text" 
                required
                placeholder="Hospital ID / Email" 
                value={formData.id}
                onChange={e => setFormData({...formData, id: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              />
            </div>
            <div className="relative">
              <input 
                type="password" 
                required
                placeholder="Password" 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Lock size={18} />}
              {loading ? 'Verifying...' : 'Secure Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HospitalPortal;
