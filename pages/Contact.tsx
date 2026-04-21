
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 py-20 px-4 md:px-24 animate-in fade-in duration-500">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Get In Touch</h1>
        <p className="text-gray-500 max-w-lg mx-auto">We're here to help. Contact us for any inquiries or support.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-3 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-8">Send us a Message</h3>
          {submitted ? (
            <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 text-center animate-in zoom-in-95">
              <CheckCircle2 className="text-emerald-500 mx-auto mb-4" size={48} />
              <h4 className="text-xl font-bold text-emerald-900 mb-2">Message Sent!</h4>
              <p className="text-emerald-700 text-sm">Thank you for reaching out. Our team will get back to you shortly.</p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input required type="text" placeholder="Your Name" className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <input required type="email" placeholder="Your Email" className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <textarea required placeholder="Your Message" rows={6} className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"></textarea>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                {loading ? 'Sending...' : 'Submit'}
              </button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-start gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">Email Us</h4>
              <p className="text-sm text-gray-500">support@pulsebridge.in</p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">Call Us</h4>
              <p className="text-sm text-gray-500">+91 1800 123 4567</p>
            </div>
          </div>

          <div className="flex items-start gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold text-blue-900 mb-1">Our Headquarters</h4>
              <p className="text-sm text-gray-500">123 Health Tech Park, Bangalore, India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
