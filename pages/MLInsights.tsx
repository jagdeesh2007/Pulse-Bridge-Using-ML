
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Search, Activity, Clock, HeartPulse, Database, ShieldCheck, Users, MapPin, Building2, Phone, CheckCircle, FileCheck, Truck, Lock, AlertTriangle, Zap, Loader2, WifiOff, History, Trash2, RefreshCw } from 'lucide-react';
import { calculateMatchProbability, syncRegistry } from '../services/ml';
import { PredictionResult, HospitalPartner } from '../types';
import { getAllCachedPredictions, clearCache, CachedPrediction } from '../services/localDb';

const indianLocations: Record<string, string[]> = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Kakinada", "Rajahmundry", "Tirupati", "Anantapur", "Kadapa"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Ziro", "Pasighat", "Along"],
  "Assam": ["Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Nagaon", "Tinsukia", "Tezpur"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Arrah", "Begusarai", "Katihar"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Rajnandgaon", "Jagdalpur"],
  "Goa": ["North Goa", "South Goa", "Panaji", "Margao", "Vasco da Gama"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Gandhinagar", "Anand", "Navsari"],
  "Haryana": ["Faridabad", "Gurugram", "Panipat", "Ambala", "Yamunanagar", "Rohtak", "Hisar", "Karnal", "Sonipat"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Solan", "Mandi", "Hamirpur", "Kullu"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubballi-Dharwad", "Mangaluru", "Belagavi", "Kalaburagi", "Davanagere", "Ballari", "Vijayapura", "Shivamogga"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Kollam", "Thrissur", "Alappuzha", "Palakkad", "Malappuram", "Kannur", "Kottayam"],
  "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna", "Ratlam", "Rewa"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad", "Solapur", "Amravati", "Navi Mumbai", "Kolhapur", "Akola", "Jalgaon", "Latur"],
  "Manipur": ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
  "Meghalaya": ["Shillong", "Tura", "Jowai"],
  "Mizoram": ["Aizawl", "Lunglei", "Saiha"],
  "Nagaland": ["Kohima", "Dimapur", "Mokokchung"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Brahmapur", "Sambalpur", "Puri", "Balasore", "Bhadrak"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Hoshiarpur", "Pathankot"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Kota", "Bikaner", "Ajmer", "Udaipur", "Bhilwara", "Alwar", "Sikar", "Bharatpur"],
  "Sikkim": ["Gangtok", "Namchi", "Geyzing"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Tiruppur", "Ambattur", "Erode", "Vellore", "Thoothukudi"],
  "Telangana": [
    "Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", 
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", 
    "Khammam", "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", 
    "Mancherial", "Medak", "Medchal–Malkajgiri", "Mulugu", "Nagarkurnool", 
    "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", 
    "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", 
    "Vikarabad", "Wanaparthy", "Warangal (Rural)", "Warangal (Urban)", "Yadadri Bhuvanagiri"
  ],
  "Tripura": ["Agartala", "Udaipur", "Dharmanagar"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Meerut", "Varanasi", "Prayagraj", "Bareilly", "Aligarh", "Moradabad", "Saharanpur", "Gorakhpur", "Noida", "Jhansi"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rudrapur", "Kashipur"],
  "West Bengal": ["Kolkata", "Howrah", "Asansol", "Siliguri", "Durgapur", "Bardhaman", "Malda", "Baharampur", "Habra", "Kharagpur"],
  "Andaman and Nicobar": ["Port Blair"],
  "Chandigarh": ["Chandigarh"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "North West Delhi", "North East Delhi", "South West Delhi", "South East Delhi"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Kathua"],
  "Ladakh": ["Leh", "Kargil"],
  "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam"]
};

const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
const organOptions = ['Kidney', 'Liver', 'Heart', 'Lungs', 'Cornea', 'Bone Marrow'];
const bloodComponents = ['Whole Blood', 'Platelets', 'Plasma', 'RBCs'];

const MLInsights: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [requestStatus, setRequestStatus] = useState<Record<string, 'idle' | 'pending' | 'approved'>>({});
  
  const [formData, setFormData] = useState({
    type: 'Blood' as 'Blood' | 'Organ',
    item: 'Platelets',
    bloodGroup: 'O+',
    urgency: 'Normal' as 'Critical' | 'Stable' | 'Normal',
    state: 'Telangana',
    city: 'Hyderabad'
  });

  const [cachedPredictions, setCachedPredictions] = useState<CachedPrediction[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  useEffect(() => {
    loadCache();
  }, []);

  const loadCache = async () => {
    const cached = await getAllCachedPredictions();
    setCachedPredictions(cached);
  };

  const handleClearCache = async () => {
    if (confirm("Clear all locally stored match data?")) {
      await clearCache();
      await loadCache();
    }
  };

  const handleSync = async () => {
    if (!isOnline) {
      alert("You must be online to sync the registry.");
      return;
    }
    setSyncing(true);
    try {
      await syncRegistry();
      await loadCache();
    } finally {
      setSyncing(false);
    }
  };

  const handleSelectFromHistory = (prediction: CachedPrediction) => {
    setResult(prediction.data);
    setShowHistory(false);
    // Try to parse the ID back into form data if possible, or just show result
    // For now, just showing the result is enough as the UI updates based on 'result'
  };

  useEffect(() => {
    if (formData.type === 'Organ' && !organOptions.includes(formData.item)) {
      setFormData(prev => ({ ...prev, item: 'Kidney' }));
    } else if (formData.type === 'Blood' && !bloodComponents.includes(formData.item)) {
      setFormData(prev => ({ ...prev, item: 'Platelets' }));
    }
  }, [formData.type]);

  useEffect(() => {
    const cities = indianLocations[formData.state];
    if (cities && !cities.includes(formData.city)) {
      setFormData(prev => ({ ...prev, city: cities[0] }));
    }
  }, [formData.state]);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setRequestStatus({});
    setLoadingStatus("Rapid scanning...");

    try {
      const res = await calculateMatchProbability({
        ...formData,
        location: `${formData.city}, ${formData.state}`
      });
      setResult(res);
      await loadCache(); // Refresh cache list
    } catch (err) {
      console.error("Discovery Scan Error:", err);
      setLoadingStatus("Error in rapid discovery.");
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (hospitalCode: string) => {
    setRequestStatus(prev => ({ ...prev, [hospitalCode]: 'pending' }));
    await new Promise(r => setTimeout(r, 800));
    setRequestStatus(prev => ({ ...prev, [hospitalCode]: 'approved' }));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16 px-4 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg">
              <BrainCircuit size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight flex items-center gap-2">
                Rapid Match Predictor
                <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Zap size={10} fill="currentColor" /> INSTANT SCAN
                </span>
                {!isOnline && (
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <WifiOff size={10} /> OFFLINE MODE
                  </span>
                )}
              </h1>
              <p className="text-gray-500 text-sm italic">Direct health grid integration across all Indian districts.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleSync}
              disabled={syncing || !isOnline}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-xs font-bold transition-all shadow-sm ${syncing ? 'bg-blue-50 border-blue-100 text-blue-400' : 'bg-white border-gray-200 text-blue-600 hover:bg-blue-50'}`}
              title="Sync common registry data for offline use"
            >
              <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing...' : 'Sync Registry'}
            </button>
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all shadow-sm"
            >
              <History size={16} />
              Local Registry ({cachedPredictions.length})
            </button>
            {cachedPredictions.length > 0 && (
              <button 
                onClick={handleClearCache}
                className="p-2 bg-white border border-gray-200 rounded-xl text-red-500 hover:bg-red-50 transition-all shadow-sm"
                title="Clear Local Cache"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        {showHistory && (
          <div className="mb-8 bg-white p-6 rounded-[32px] shadow-xl border border-blue-50 animate-in slide-in-from-top duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-blue-900 flex items-center gap-2">
                <Database size={20} className="text-blue-600" />
                Local Offline Registry
              </h3>
              <button onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-gray-600 text-xs font-bold">Close</button>
            </div>
            {cachedPredictions.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm italic">No local data stored yet. Perform a scan while online to save results.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cachedPredictions.map((pred) => (
                  <button
                    key={pred.id}
                    onClick={() => handleSelectFromHistory(pred)}
                    className="text-left p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[8px] font-black rounded-full uppercase">
                        {pred.id.split('-')[0]}
                      </span>
                      <span className="text-[8px] text-gray-400 font-bold">
                        {new Date(pred.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-xs font-black text-blue-900 group-hover:text-blue-600 transition-colors">
                      {pred.id.split('-')[1]} • {pred.id.split('-')[2]}
                    </div>
                    <div className="text-[10px] text-gray-500 font-medium truncate">
                      {pred.id.split('-')[3]}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <form onSubmit={handleCalculate} className="bg-white p-6 rounded-[32px] shadow-2xl border border-gray-50 space-y-6 sticky top-24">
              <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-[10px] mb-1 uppercase tracking-tighter">
                  <Database size={12} /> Registry Search
                </div>
                <div className="text-[10px] text-emerald-500 font-medium">Tracking {Object.values(indianLocations).flat().length} Districts</div>
              </div>

              {/* Step 1: Blood Group */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-blue-900 uppercase tracking-widest block">1. Patient Blood Group</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {bloodGroups.map(bg => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setFormData({...formData, bloodGroup: bg})}
                      className={`py-2 text-[10px] font-black rounded-lg border transition-all ${formData.bloodGroup === bg ? 'bg-red-600 border-red-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-400 hover:border-gray-300'}`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Resource Type & Items */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-blue-900 uppercase tracking-widest block">2. Required Resource</label>
                <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl mb-2">
                  {['Blood', 'Organ'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({...formData, type: t as any})}
                      className={`py-2 text-xs font-bold rounded-lg transition-all ${formData.type === t ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <select 
                  value={formData.item}
                  onChange={(e) => setFormData({...formData, item: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-xs font-bold text-gray-700 outline-none"
                >
                  {(formData.type === 'Blood' ? bloodComponents : organOptions).map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              {/* Step 3: Location */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-blue-900 uppercase tracking-widest block">3. Location Filter</label>
                <div className="space-y-2">
                  <select 
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-[10px] font-bold"
                  >
                    {Object.keys(indianLocations).sort().map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  <select 
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-[10px] font-bold"
                  >
                    {indianLocations[formData.state]?.sort().map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest active:scale-95 disabled:opacity-50"
              >
                {loading ? <Activity className="animate-spin" size={18} /> : <Search size={18} />}
                {loading ? 'Discovering...' : 'Find Matches Now'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-3">
            {!result && !loading ? (
              <div className="h-full flex flex-col items-center justify-center bg-white rounded-[48px] border-2 border-dashed border-gray-100 p-20 text-center">
                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-8">
                   <Building2 size={64} className="text-blue-100" />
                </div>
                <h3 className="text-2xl font-black text-blue-900 mb-2">Discovery Ready</h3>
                <p className="text-gray-400 max-w-sm text-sm font-medium">Configure criteria and click 'Find Matches Now' for an instant search across {Object.keys(indianLocations).length} states.</p>
              </div>
            ) : loading ? (
              <div className="h-full flex flex-col items-center justify-center bg-white rounded-[48px] shadow-2xl p-20 text-center border border-blue-50">
                <div className="w-48 h-48 mb-12 relative flex items-center justify-center">
                   <Zap size={64} className="text-blue-600 animate-pulse" fill="currentColor" />
                   <div className="absolute inset-0 border-[8px] border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
                <h3 className="text-3xl font-black text-blue-900 mb-2 tracking-tighter">Fast-Scanning Registry...</h3>
                <p className="text-gray-400 text-sm italic">Querying PulseBridge Federated Grid for {formData.city}, {formData.state}.</p>
              </div>
            ) : result ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Confidence Bar */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-[40px] shadow-lg border border-gray-50 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Match Confidence</div>
                      <div className="text-8xl font-black text-blue-600 tracking-tighter">{result.probability}%</div>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-3xl border border-emerald-100">
                       <ShieldCheck className="text-emerald-500" size={32} />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-[40px] shadow-lg border border-gray-50 flex flex-col justify-center gap-4">
                    <div className="flex items-center gap-3">
                       <Clock size={18} className="text-amber-500" />
                       <div className="text-sm font-black text-blue-900">{result.estimatedWaitTime} wait</div>
                    </div>
                    <div className="flex items-center gap-3">
                       <HeartPulse size={18} className="text-red-500" />
                       <div className="text-sm font-black text-blue-900">{result.compatibilityScore}% bio-score</div>
                    </div>
                  </div>
                  <div className="bg-blue-900 p-6 rounded-[40px] text-white flex flex-col items-center justify-center text-center shadow-lg">
                    <div className="text-[9px] font-black text-blue-300 uppercase tracking-widest mb-2">Registry Mode</div>
                    <div className="text-xl font-black bg-blue-800 px-4 py-1.5 rounded-2xl border border-blue-700">
                      {formData.urgency.toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-[48px] shadow-xl border border-gray-100">
                    <h4 className="text-lg font-black text-blue-900 mb-6">Certified Partners in {formData.city}</h4>
                    <div className="space-y-4">
                      {result.hospitalPartners.map((hospital, idx) => {
                        const status = requestStatus[hospital.recognisedCode] || 'idle';
                        return (
                          <div key={idx} className="p-5 bg-gray-50 rounded-[32px] border border-gray-100 hover:bg-white transition-all">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h5 className="text-sm font-black text-blue-900">{hospital.name}</h5>
                                <div className="text-[9px] font-black text-emerald-600 uppercase">CODE: {hospital.recognisedCode}</div>
                              </div>
                              <span className="px-2 py-0.5 rounded-full text-[8px] font-black uppercase bg-blue-100 text-blue-700">
                                {hospital.availabilityStatus} Stock
                              </span>
                            </div>

                            {status === 'idle' ? (
                              <button 
                                onClick={() => handleRequest(hospital.recognisedCode)}
                                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black rounded-2xl transition-all"
                              >
                                Request Immediate Allocation
                              </button>
                            ) : status === 'pending' ? (
                              <div className="w-full py-2.5 bg-amber-50 text-amber-700 text-[10px] font-black rounded-2xl flex items-center justify-center gap-2">
                                <Loader2 size={14} className="animate-spin" /> Verifying...
                              </div>
                            ) : (
                              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-3">
                                <div className="text-[9px] font-black text-emerald-800 uppercase flex items-center gap-1">
                                  <Truck size={12} /> Allocation Secure
                                </div>
                                <p className="text-[10px] font-bold text-gray-700">{hospital.address}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[48px] shadow-xl border border-gray-100">
                    <h4 className="text-lg font-black text-blue-900 mb-6">Local Registry Matches</h4>
                    <div className="space-y-3">
                      {result.potentialDonors.map((donor, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-[24px] border border-gray-100">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white text-xs">
                                 {donor.initials}
                              </div>
                              <div>
                                 <div className="text-xs font-black text-blue-900">{donor.bloodGroup} Match</div>
                                 <div className="text-[9px] font-bold text-gray-400">{donor.distanceKm} km from {formData.city}</div>
                              </div>
                           </div>
                           <ShieldCheck size={14} className="text-emerald-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-blue-900 text-white p-10 rounded-[56px] shadow-sm">
                  <h4 className="text-xl font-black mb-8 text-center">AI Strategic Insights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.recommendations.map((rec, i) => (
                      <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/10 text-xs font-bold text-blue-100">
                        {rec}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MLInsights;
