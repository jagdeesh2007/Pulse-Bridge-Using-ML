
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Twitter, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white py-16 px-4 md:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Heart className="text-red-400 w-6 h-6" fill="currentColor" />
            <span className="text-2xl font-bold">PulseBridge</span>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            Connecting lives, saving futures. Your trusted partner in organ and blood donation across India.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-blue-100">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/ml-insights" className="hover:text-white">Match Predictor</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">For Partners</h4>
          <ul className="space-y-3 text-sm text-blue-100">
            <li><Link to="/hospital-portal" className="hover:text-white">Hospital Portal</Link></li>
            <li><Link to="/organ-center" className="hover:text-white">Organ Center Portal</Link></li>
            <li><Link to="/safety" className="hover:text-white">IoT Safety System</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-blue-800 rounded-full hover:bg-blue-700 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-2 bg-blue-800 rounded-full hover:bg-blue-700 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-blue-800 rounded-full hover:bg-blue-700 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-blue-800 text-center text-xs text-blue-300">
        © 2026 PulseBridge. All rights reserved. A conceptual project.
      </div>
    </footer>
  );
};

export default Footer;
