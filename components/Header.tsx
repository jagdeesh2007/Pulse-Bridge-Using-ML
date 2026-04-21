
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Heart, BrainCircuit, User } from 'lucide-react';
import { getCurrentUser } from '../services/localDb';

const Header: React.FC = () => {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUser();
      if (user) setUserName(user.name);
    };
    fetchUser();
    // Poll for changes since we don't have a global state manager
    const interval = setInterval(fetchUser, 2000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Donor Dashboard', path: '/dashboard' },
    { name: 'AI & IoT Safety', path: '/safety' },
    { name: 'Match Predictor', path: '/ml-insights' },
    { name: 'Hospital Portal', path: '/hospital-portal' },
    { name: 'Organ Center Portal', path: '/organ-center' },
    { name: 'FAQs', path: '/faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 px-4 md:px-12 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
          <Heart className="text-white w-5 h-5" fill="currentColor" />
        </div>
        <span className="text-xl font-bold text-blue-900 tracking-tight">PulseBridge</span>
      </Link>

      <nav className="hidden lg:flex items-center gap-6">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${
                isActive ? 'text-blue-700 font-semibold' : 'text-gray-600 hover:text-blue-600'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {userName ? (
        <Link 
          to="/dashboard" 
          className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold border border-blue-100 active:scale-95 transition-transform"
        >
          <User size={16} />
          {userName}
        </Link>
      ) : (
        <Link 
          to="/auth" 
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          Register / Login
        </Link>
      )}
    </header>
  );
};

export default Header;
