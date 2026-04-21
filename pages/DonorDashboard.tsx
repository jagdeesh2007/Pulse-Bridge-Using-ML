
import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, HeartPulse, BrainCircuit, Activity, MapPin, Stethoscope, Scale, Droplets, Calendar, AlertCircle, CheckCircle2, Loader2, RefreshCw, Lock, Zap, Users, LogOut } from 'lucide-react';
import { checkDonorEligibility } from '../services/eligibility';
import { EligibilityResponse, User } from '../types';
import { getCurrentUser, logoutAll } from '../services/localDb';
import { useNavigate } from 'react-router-dom';

const DonorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Default mock fallback
  const defaultUser: User = {
    name: "Priya Sharma",
    bloodGroup: "O+",
    stats: {
      bloodDonations: 5,
      organStatus: 'Pledged',
      lastDonationDate: '2024-11-20',
      verifiedHemoglobin: 13.8,
      lastLabSync: '2025-01-10'
    },
    badges: ['First Donation', '5 Donations', 'Organ Donor']
  };

  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState<EligibilityResponse | null>(null);
  
  const [formData, setFormData] = useState({
    age: 25,
    weight: 65,
    hemoglobin: defaultUser.stats.verifiedHemoglobin,
    lastDonationDate: defaultUser.stats.lastDonationDate,
    chronicDisease: false
  });

  useEffect(() => {
    const fetchUser = async () => {
      const localUser = await getCurrentUser();
      if (localUser) {
        const user: User = {
          name: localUser.name,
          bloodGroup: localUser.bloodGroup,
          stats: defaultUser.stats, // Keep mock stats for now
          badges: defaultUser.badges
        };
        setCurrentUser(user);
        setFormData(prev => ({
          ...prev,
          hemoglobin: user.stats.verifiedHemoglobin,
          lastDonationDate: user.stats.lastDonationDate
        }));
      } else {
        setCurrentUser(defaultUser);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await logoutAll();
    navigate('/auth');
  };

  const activeUser = currentUser || defaultUser;

  // Effect to handle the initial "Smart Sync" animation - Accelerated
  useEffect(() => {
    const runSync = async () => {
      setSyncing(true);
      await new Promise(r => setTimeout(r, 600)); 
      setSyncing(false);
    };
    runSync();
  }, []);

  const handleEligibilityCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await checkDonorEligibility(formData);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 md:px-24 py-12 bg-gray-50 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-blue-900">Donor Dashboard</h1>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-red-500 transition-colors bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm"
          >
            <LogOut size={16} />
            Logout
          </button>
          <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2">
            <Activity className="text-emerald-500 animate-pulse" size={16} />
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">System Status: Active</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Profile & ML Insights */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-4 border-blue-50">
                <Users size={48} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-blue-900">{activeUser.name}</h2>
                <p className="text-sm font-medium text-red-500 flex items-center gap-1">
                   <Activity size={14} /> Blood Group: <span className="font-bold">{activeUser.bloodGroup}</span>
                </p>
              </div>
            </div>
            <div className="space-y-4 pt-6 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Historical Impact:</span>
                <span className="text-2xl font-bold text-blue-700">{activeUser.stats.bloodDonations} Lives</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Organ Donor Status:</span>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">{activeUser.stats.organStatus}</span>
              </div>
            </div>
          </div>

          {/* AI Matching Insights */}
          <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl border border-blue-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <BrainCircuit size={100} />
            </div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BrainCircuit size={20} className="text-blue-400" />
              AI Matching Engine
            </h3>
            <div className="space-y-6 relative z-10">
              <div className="bg-white/10 p-4 rounded-2xl">
                 <div className="text-[10px] font-bold text-blue-300 uppercase mb-2 flex items-center gap-1">
                   <Zap size={10} fill="currentColor" /> Live Matches Discovered
                 </div>
                 <div className="text-3xl font-black">12</div>
                 <p className="text-[10px] text-blue-200 mt-1">High-priority recipients matching your {activeUser.bloodGroup} profile within 50km.</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                  <MapPin size={14} className="text-red-400" />
                  <div className="text-xs">
                     <span className="font-bold">City Hospital</span> needs O+ Blood
                     <div className="text-[10px] text-blue-300">Urgency: Critical</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                  <MapPin size={14} className="text-blue-400" />
                  <div className="text-xs">
                     <span className="font-bold">MedCenter Alpha</span> Organ Match
                     <div className="text-[10px] text-blue-300">Potential Match ID: #PZ-991</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => alert("Emergency call protocol initiated. A coordinator will contact you within 2 minutes.")}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-lg active:scale-95"
              >
                 Schedule Emergency Call
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Badges, Benefits & AI ELIGIBILITY */}
        <div className="lg:col-span-2 space-y-8">
          {/* AI Eligibility Check Section - ENHANCED FOR AUTOMATION */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Stethoscope size={20} />
                </div>
                <h3 className="text-lg font-bold text-blue-900">AI Eligibility Check</h3>
              </div>
              <div className="flex items-center gap-2">
                {syncing && <Loader2 className="animate-spin text-emerald-500" size={14} />}
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 flex items-center gap-1">
                   <Lock size={10} /> Secure Health ID Linked
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
              {/* Form Input with Auto-Fetched Data */}
              <form onSubmit={handleEligibilityCheck} className="space-y-5">
                <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 mb-2">
                   <p className="text-[10px] text-blue-600 font-bold uppercase mb-3 flex items-center gap-1">
                     <RefreshCw size={10} className={syncing ? 'animate-spin' : ''} /> Verified Clinical Records
                   </p>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-400 uppercase font-black">Hemoglobin</span>
                        <div className="flex items-center gap-2">
                          <Droplets size={14} className="text-red-500" />
                          <span className="text-sm font-bold text-blue-900">{activeUser.stats.verifiedHemoglobin} g/dL</span>
                          <CheckCircle2 size={12} className="text-emerald-500" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-400 uppercase font-black">Last Donation</span>
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-blue-500" />
                          <span className="text-sm font-bold text-blue-900">{activeUser.stats.lastDonationDate}</span>
                          <CheckCircle2 size={12} className="text-emerald-500" />
                        </div>
                      </div>
                   </div>
                   <div className="mt-3 text-[8px] text-blue-400 italic">
                      Records synced from PulseBridge SmartLabs on {activeUser.stats.lastLabSync}
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 flex items-center gap-1">
                      <Calendar size={10} /> Age
                    </label>
                    <input 
                      type="number" 
                      value={formData.age}
                      onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-400 outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 flex items-center gap-1">
                      <Scale size={10} /> Weight (kg)
                    </label>
                    <input 
                      type="number" 
                      value={formData.weight}
                      onChange={e => setFormData({...formData, weight: parseInt(e.target.value)})}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-400 outline-none" 
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={formData.chronicDisease}
                    onChange={e => setFormData({...formData, chronicDisease: e.target.checked})}
                    className="w-4 h-4 rounded text-emerald-500" 
                  />
                  <span className="text-xs font-medium text-gray-600">Any New Chronic Disease?</span>
                </label>

                <button 
                  type="submit" 
                  disabled={loading || syncing}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 text-sm active:scale-95 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} fill="white" />}
                  {loading ? 'Fast Verification...' : 'Verify Instant Eligibility'}
                </button>
              </form>

              {/* Result Area */}
              <div className="h-full flex flex-col justify-center min-h-[180px]">
                {!result && !loading ? (
                  <div className="text-center p-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 opacity-60">
                    <BrainCircuit size={40} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-xs text-gray-500 font-medium">Fast-scan ready. Syncing clinical records...</p>
                  </div>
                ) : loading ? (
                  <div className="text-center p-6 space-y-4">
                    <div className="relative w-12 h-12 mx-auto">
                       <Loader2 size={48} className="text-emerald-500 animate-spin absolute inset-0" />
                       <BrainCircuit size={24} className="text-blue-500 absolute top-3 left-3 animate-pulse" />
                    </div>
                    <p className="text-xs font-bold text-emerald-600 animate-pulse uppercase tracking-widest">Rapid ML Analysis...</p>
                  </div>
                ) : result ? (
                  <div className={`p-6 rounded-2xl border ${
                    result.eligible ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'
                  } animate-in fade-in zoom-in-95 duration-300 shadow-sm`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {result.eligible ? <CheckCircle2 className="text-emerald-600" size={18} /> : <AlertCircle className="text-red-600" size={18} />}
                        <h4 className={`font-bold text-sm ${result.eligible ? 'text-emerald-800' : 'text-red-800'}`}>
                          {result.eligible ? 'Clearance Granted' : 'Clearance Denied'}
                        </h4>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        result.riskLevel === 'Low' ? 'bg-emerald-200 text-emerald-800' : 
                        result.riskLevel === 'Medium' ? 'bg-amber-200 text-amber-800' : 
                        'bg-red-200 text-red-800'
                      }`}>
                        {result.riskLevel} Risk
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed font-medium bg-white/50 p-4 rounded-xl border border-white/50">
                      {result.message}
                    </p>
                    {result.eligible && (
                      <div className="mt-4 pt-4 border-t border-emerald-200/50">
                        <button 
                          onClick={() => alert("QR Pass generated and synced to your mobile device.")}
                          className="w-full bg-white text-emerald-600 border border-emerald-200 font-bold py-2 rounded-lg text-[10px] uppercase tracking-wider hover:bg-emerald-50 transition-colors active:scale-95"
                        >
                           Generate QR Pass
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-blue-900 mb-8">Ecosystem Recognition</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: 'First Donation', active: true },
                { name: '5 Donations', active: true },
                { name: '10 Donations', active: false, locked: true },
                { name: 'Organ Donor', active: true },
              ].map((badge, idx) => (
                <div key={idx} className={`p-6 rounded-2xl flex flex-col items-center gap-3 text-center border transition-all ${badge.active ? 'bg-amber-50 border-amber-100 cursor-pointer hover:shadow-md' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                  <Award className={`w-10 h-10 ${badge.active ? 'text-amber-500' : 'text-gray-300'}`} fill={badge.active ? 'currentColor' : 'none'} />
                  <span className={`text-xs font-bold ${badge.active ? 'text-amber-800' : 'text-gray-500'}`}>{badge.name} {badge.locked && '(Locked)'}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-8">
              <ShieldCheck className="text-emerald-500" />
              <h3 className="text-lg font-bold text-blue-900">Your Donor Benefits</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-500">
                <h4 className="font-bold text-emerald-800 mb-1 text-sm">Emergency Priority</h4>
                <p className="text-[11px] text-emerald-700 leading-relaxed">ML algorithms prioritize donors during hospital triage in all 524 partner facilities.</p>
              </div>
              <div className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-500">
                <h4 className="font-bold text-emerald-800 mb-1 text-sm">Health Insurance Credit</h4>
                <p className="text-[11px] text-emerald-700 leading-relaxed">Earn Pulse-Credits linked to your government health ID for every donation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
