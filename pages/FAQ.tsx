
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Send, Loader2 } from 'lucide-react';
import { askPulse } from '../services/gemini';

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello there! I'm Pulse, your AI assistant for PulseBridge. I can help you with questions about the platform, its features, and how it works. If you have any questions about PulseBridge, please feel free to ask!" }
  ]);

  const faqs = [
    { q: "Who is eligible to become a donor?", a: "Most healthy adults between 18-65 years can donate blood. Organ donation eligibility is determined on a case-by-case medical basis, usually at the time of pledging." },
    { q: "What are the benefits of registering on PulseBridge?", a: "Aside from saving lives, registered donors receive priority emergency treatment and medical bill discounts at our partner hospitals." },
    { q: "How is the safety of my data ensured?", a: "We use hospital-grade encryption and strictly follow medical data privacy regulations to ensure your personal and health information is secure." },
    { q: "Can I donate to a specific person?", a: "While PulseBridge primarily functions on a community-need basis to ensure maximum life-saving efficiency, we also facilitate directed donations in critical scenarios." },
  ];

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setQuery('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await askPulse(userMsg);
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setLoading(false);
  };

  return (
    <div className="bg-gray-50 py-16 px-4 md:px-24 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-500">Find answers to common questions about our platform and the donation process.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* FAQ List */}
          <div>
            <h2 className="text-xl font-bold text-blue-900 mb-8 border-l-4 border-blue-600 pl-4 uppercase tracking-widest text-sm">Common Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button 
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-blue-800">{faq.q}</span>
                    {openIdx === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {openIdx === idx && (
                    <div className="px-6 pb-6 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-50 mt-2">
                      <div className="pt-4">{faq.a}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Assistant */}
          <div className="bg-white rounded-3xl shadow-xl border-t-4 border-blue-600 overflow-hidden flex flex-col h-[600px]">
            <div className="bg-white px-8 py-6 border-b border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-500">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="font-bold text-blue-900">AI-Powered Assistant</h3>
                <p className="text-xs text-gray-500">Have a different question? Ask our AI assistant, Pulse!</p>
              </div>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-4 bg-blue-50/20">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white border border-blue-100 text-gray-700 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-blue-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 className="animate-spin text-blue-500" size={16} />
                    <span className="text-xs text-gray-500">Pulse is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleAsk} className="p-6 border-t border-gray-100 bg-white">
              <div className="relative">
                <textarea 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask me anything about PulseBridge..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50 text-sm resize-none pr-12"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleAsk(e);
                    }
                  }}
                />
                <button 
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="absolute bottom-3 right-3 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
