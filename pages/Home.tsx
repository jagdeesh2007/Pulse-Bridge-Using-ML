
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Activity, Users, Hospital, ShieldCheck, HeartPulse } from 'lucide-react';

const Home: React.FC = () => {
  const bloodNeeds = [
    { group: 'O+', label: 'Universal Group O', units: 62 },
    { group: 'A+', label: 'Universal Group A', units: 39 },
    { group: 'B+', label: 'Universal Group B', units: 52 },
    { group: 'AB+', label: 'Universal Group AB', units: 49 },
    { group: 'O-', label: 'Universal Group O', units: 23 },
    { group: 'A-', label: 'Universal Group A', units: 20 },
  ];

  const organAvailability = [
    { name: 'Kidney', units: 25 },
    { name: 'Liver', units: 24 },
    { name: 'Heart', units: 10 },
    { name: 'Lungs', units: 15 },
    { name: 'Cornea', units: 36 },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="bg-blue-50 py-24 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-6">
          PulseBridge: ML-Powered Healthcare
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          India's revolutionary platform linking organ donors, hospitals, and recipients with the power of Machine Learning and IoT.
        </p>
        <Link 
          to="/auth" 
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-xl transform hover:scale-105 transition-all"
        >
          Become a Donor Today
        </Link>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-2">Our Impact at a Glance</h2>
        <p className="text-center text-gray-500 mb-12">We are committed to making a difference, one life at a time.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-blue-50 p-10 rounded-3xl text-center border border-blue-100 shadow-sm">
            <div className="text-4xl font-extrabold text-blue-700 mb-2">10,000+</div>
            <div className="text-gray-600 font-medium">Lives Saved</div>
          </div>
          <div className="bg-emerald-50 p-10 rounded-3xl text-center border border-emerald-100 shadow-sm">
            <div className="text-4xl font-extrabold text-emerald-600 mb-2">500+</div>
            <div className="text-gray-600 font-medium">Partner Hospitals</div>
          </div>
          <div className="bg-red-50 p-10 rounded-3xl text-center border border-red-100 shadow-sm">
            <div className="text-4xl font-extrabold text-red-500 mb-2">1,000,000+</div>
            <div className="text-gray-600 font-medium">Registered Donors</div>
          </div>
        </div>
      </section>

      {/* Availability */}
      <section className="py-20 bg-white px-4">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-2">Real-Time Availability</h2>
        <p className="text-center text-gray-500 mb-12 text-sm">Live inventory from our network of hospitals and organ centers. Last updated: just now.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Blood Needs */}
          <div>
            <h3 className="text-xl font-bold text-red-600 mb-6 border-l-4 border-red-500 pl-3">Urgent Blood Needs</h3>
            <div className="space-y-4">
              {bloodNeeds.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-red-500">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">{item.group}</div>
                      <div className="text-xs text-gray-500">{item.label}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">{item.units}</div>
                    <div className="text-xs text-gray-500 uppercase">Units</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Organ Availability */}
          <div>
            <h3 className="text-xl font-bold text-blue-700 mb-6 border-l-4 border-blue-600 pl-3">Organ Availability</h3>
            <div className="space-y-4">
              {organAvailability.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-default">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-500">
                      <HeartPulse size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">{item.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-800">{item.units}</div>
                    <div className="text-xs text-gray-500 uppercase">Units</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why PulseBridge */}
      <section className="py-24 bg-gray-50 px-4">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-2">Why Choose PulseBridge?</h2>
        <p className="text-center text-gray-500 mb-16">A comprehensive ecosystem designed for safety, efficiency, and trust.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: Users, title: 'Unified Donor Platform', desc: 'One single place to register as a blood or organ donor, manage your profile, and see your impact.' },
            { icon: Activity, title: 'Hospital-Only Delivery', desc: 'Our secure logistics ensure that donations are delivered directly to verified hospitals, eliminating misuse.' },
            { icon: ShieldCheck, title: 'ML-Powered Safety', desc: 'Advanced Machine Learning and IoT sensors monitor transport conditions 24/7, guaranteeing the viability of every donation.' },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-4">{feature.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
