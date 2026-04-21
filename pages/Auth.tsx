
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUser, getUser, logoutAll } from '../services/localDb';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regBlood, setRegBlood] = useState('A+');
  const [regPass, setRegPass] = useState('');

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPass) {
      setError('Please fill all fields');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Check if user exists
      const existing = await getUser(regEmail);
      if (existing) {
        setError('User already exists with this email');
        setLoading(false);
        return;
      }

      await logoutAll();
      await saveUser({
        name: regName,
        email: regEmail,
        bloodGroup: regBlood,
        password: regPass,
        isLoggedIn: true
      });

      setSuccess('Registration successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError('Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPass) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const user = await getUser(loginEmail);
      if (!user || user.password !== loginPass) {
        setError('Invalid email or password');
        setLoading(false);
        return;
      }

      await logoutAll();
      user.isLoggedIn = true;
      await saveUser(user);

      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError('Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20 px-4">
      <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row animate-in zoom-in-95 duration-700">
        
        {/* Register Section */}
        <div className="flex-1 p-12 lg:p-16 border-b md:border-b-0 md:border-r border-gray-100">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-2">Become a Lifesaver</h2>
          <p className="text-sm text-gray-500 mb-10">Create your account to join our community of donors.</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 text-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-emerald-50 text-emerald-600 rounded-xl flex items-center gap-3 text-sm animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleRegister}>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Blood Group</label>
              <select 
                value={regBlood}
                onChange={(e) => setRegBlood(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400 appearance-none"
              >
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400" 
              />
            </div>
            <div className="flex items-center gap-2 py-2">
              <input type="checkbox" id="terms" className="w-4 h-4 rounded text-emerald-500" required />
              <label htmlFor="terms" className="text-xs text-gray-500">I agree to the <a href="#" className="text-blue-600 font-bold">Terms and Conditions</a></label>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Register'}
            </button>
          </form>
        </div>

        {/* Login Section */}
        <div className="flex-1 p-12 lg:p-16 bg-blue-50/30">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-2">Already a Member?</h2>
          <p className="text-sm text-gray-500 mb-10">Login to access your donor dashboard.</p>
          
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-blue-100 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-blue-100 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400" 
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded text-blue-500" />
                Remember me
              </label>
              <a href="#" className="text-xs text-blue-600 font-bold hover:underline">Forgot your password?</a>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Auth;
