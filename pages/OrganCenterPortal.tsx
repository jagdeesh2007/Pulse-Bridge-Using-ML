
import React, { useState } from 'react';
import { Landmark, Lock, CheckCircle2, Loader2, Activity, Truck, Package, LogOut } from 'lucide-react';

const OrganCenterPortal: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('pb_organ_session') === 'true';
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
        setError('Verification failed. Invalid Organ Center credentials.');
        setLoading(false);
        return;
      }

      localStorage.setItem('pb_organ_session', 'true');
      setIsLoggedIn(true);
      setLoading(false);
    }, 1200);
  };

  const handleLogout = () => {
    localStorage.removeItem('pb_organ_session');
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 md:p-12 animate-in fade-in duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
                <Landmark size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">Regional Organ Center</h1>
                <p className="text-xs text-gray-500 font-medium">Center ID: PB-ORG-0042</p>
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
                <Package className="text-blue-500" />
                <h3 className="font-bold text-blue-900">Current Inventory</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-800">Kidney (Left)</span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded">O+</span>
                  </div>
                  <p className="text-xs text-gray-500">Viability: 18h remaining</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-800">Cornea (Pair)</span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Any</span>
                  </div>
                  <p className="text-xs text-gray-500">Viability: 48h remaining</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Truck className="text-emerald-500" />
                <h3 className="font-bold text-blue-900">Active Shipments</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-emerald-700 uppercase">En Route</span>
                    <span className="text-[10px] text-gray-400">ID: #SH-229</span>
                  </div>
                  <p className="text-sm font-bold text-gray-800">Liver to City General</p>
                  <p className="text-xs text-gray-500">Temp: 4.2°C (Optimal)</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Activity className="text-red-500" />
                <h3 className="font-bold text-blue-900">Urgent Matches</h3>
              </div>
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <p className="text-sm font-bold text-gray-800">Heart Match Found</p>
                <p className="text-xs text-gray-500 mb-3">Recipient at Apollo Med</p>
                <button 
                  onClick={() => alert("Heart transplant protocol initiated. Coordination teams notified.")}
                  className="w-full bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-colors active:scale-95"
                >
                  Initiate Protocol
                </button>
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
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-6">
            <Landmark size={32} />
          </div>
          <h1 className="text-2xl font-extrabold text-blue-900 mb-3 text-center">PulseBridge Organ Center Portal</h1>
          <p className="text-center text-gray-500 text-sm leading-relaxed">
            A dedicated and secure portal for our organ center partners to manage inventory, update availability, and oversee the safe handling and transport of organs.
          </p>
        </div>

        <div className="bg-emerald-50/30 p-8 rounded-2xl border border-emerald-100">
          <h3 className="text-center font-bold text-emerald-800 mb-6">Secure Login</h3>
          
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
                placeholder="Center ID / Email" 
                value={formData.id}
                onChange={e => setFormData({...formData, id: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
              />
            </div>
            <div className="relative">
              <input 
                type="password" 
                required
                placeholder="Password" 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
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

export default OrganCenterPortal;
