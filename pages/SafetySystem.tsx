
import React, { useState, useEffect } from 'react';
import { Thermometer, Radio, Bell, ArrowRight, BrainCircuit, Network, BarChart3 } from 'lucide-react';

const SafetySystem: React.FC = () => {
  const [temp, setTemp] = useState(2.3);
  const [bloodTemp, setBloodTemp] = useState(22.1);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp(prev => Number((prev + (Math.random() * 0.2 - 0.1)).toFixed(1)));
      setBloodTemp(prev => Number((prev + (Math.random() * 0.2 - 0.1)).toFixed(1)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white animate-in fade-in duration-500">
      <section className="py-20 text-center bg-gray-50">
        <h1 className="text-4xl font-extrabold text-blue-900 mb-4">PulseBridge's AI & IoT Safety System</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Ensuring the integrity and viability of every donation with cutting-edge technology.</p>
      </section>

      <div className="max-w-6xl mx-auto py-20 px-4">
        {/* ML Explanation Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
          <div>
            <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <BrainCircuit size={28} />
            </div>
            <h2 className="text-3xl font-bold text-blue-900 mb-6">How Machine Learning Powers PulseBridge</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our platform goes beyond simple tracking. We utilize a proprietary Machine Learning stack to optimize every second of the life-saving process:
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="shrink-0 p-2 bg-blue-50 text-blue-600 rounded-lg h-fit"><Network size={20} /></div>
                <div>
                  <h4 className="font-bold text-blue-900">Compatibility Prediction</h4>
                  <p className="text-sm text-gray-500">ML models analyze HLA markers and tissue typing to predict biological compatibility scores for organ transplants.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 p-2 bg-emerald-50 text-emerald-600 rounded-lg h-fit"><BarChart3 size={20} /></div>
                <div>
                  <h4 className="font-bold text-blue-900">Waitlist Optimization</h4>
                  <p className="text-sm text-gray-500">Algorithms forecast local demand patterns to move blood inventory to where it will be needed before the emergency happens.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-900 to-blue-700 p-8 rounded-[40px] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 opacity-10">
                <BrainCircuit size={200} />
             </div>
             <div className="relative z-10 text-white">
                <h4 className="text-xl font-bold mb-8">Pulse ML Model v2.4</h4>
                <div className="space-y-6">
                   <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                      <div className="flex justify-between text-xs mb-2"><span>Matching Accuracy</span><span>99.2%</span></div>
                      <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                         <div className="bg-emerald-400 h-full w-[99%]"></div>
                      </div>
                   </div>
                   <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                      <div className="flex justify-between text-xs mb-2"><span>Logistics Delay Prediction</span><span>&lt;1 min</span></div>
                      <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                         <div className="bg-blue-400 h-full w-[94%]"></div>
                      </div>
                   </div>
                   <div className="pt-4 text-xs text-blue-200">
                      *Trained on 5M+ anonymized healthcare data points.
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-24">
          <div className="bg-blue-50 py-6 px-10 text-center">
            <h3 className="text-xl font-bold text-blue-900">Live Transport Monitoring Dashboard</h3>
          </div>
          
          <div className="p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-blue-50/50 p-10 rounded-2xl border border-blue-100 text-center">
                <div className="text-blue-700 text-sm font-bold mb-4 uppercase tracking-wider">Blood Storage</div>
                <div className="text-6xl font-black text-blue-900 mb-2">{temp}°C</div>
                <div className="text-xs font-semibold text-blue-500">Optimal: 2-6°C</div>
              </div>
              <div className="bg-blue-50/50 p-10 rounded-2xl border border-blue-100 text-center">
                <div className="text-blue-700 text-sm font-bold mb-4 uppercase tracking-wider">Red Blood Cells</div>
                <div className="text-6xl font-black text-blue-900 mb-2">{bloodTemp}°C</div>
                <div className="text-xs font-semibold text-blue-500">Optimal: 20-24°C</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-10">
              <div className="flex items-center gap-2 text-blue-700">
                <Thermometer size={18} />
                <span className="text-sm font-semibold">IoT Temp Sensors</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600">
                <Radio size={18} />
                <span className="text-sm font-semibold">Real-time Data Sync</span>
              </div>
              <div className="flex items-center gap-2 text-red-500">
                <Bell size={18} />
                <span className="text-sm font-semibold">AI-Powered Alerts</span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-blue-900 text-center mb-16">The Secure Delivery Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start relative">
          {[
            { step: '1', title: 'Collection', desc: 'Donation at a certified center.' },
            { step: '2', title: 'IoT Packaging', desc: 'Packed in smart, temperature-controlled containers.' },
            { step: '3', title: 'AI Monitoring', desc: '24/7 tracking with instant AI alerts for deviations.' },
            { step: '4', title: 'Secure Delivery', desc: 'Delivered directly to the verified partner hospital.' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-2xl font-bold mb-6 relative">
                {item.step}
                {idx < 3 && <ArrowRight className="hidden md:block absolute -right-6 text-gray-300" />}
              </div>
              <h4 className="font-bold text-blue-900 mb-2">{item.title}</h4>
              <p className="text-xs text-gray-500 px-4">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SafetySystem;
