
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 bg-blue-900 p-12 lg:p-16 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-extrabold mb-6">Ready for a <span className="text-blue-400">Sparkling</span> Space?</h2>
            <p className="text-blue-100 text-lg mb-12 leading-relaxed opacity-80">
              We're ready to tackle your project anywhere in Georgia. Call us today for a detailed walkthrough and personalized quote.
            </p>
            
            <div className="space-y-8">
              <a href="tel:4702726552" className="flex items-center group">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center mr-4 group-hover:bg-blue-600 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-sm text-blue-300 font-bold uppercase tracking-widest">Call or Text</p>
                  <p className="text-2xl font-bold">(470) 272-6552</p>
                </div>
              </a>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-sm text-blue-300 font-bold uppercase tracking-widest">Operating Hours</p>
                  <p className="text-xl font-bold">24/7 Priority Support</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-16 border-t border-blue-800">
            <p className="text-blue-300 text-sm">Serving Atlanta, Savannah, Columbus, Augusta, and surrounding areas in Georgia.</p>
          </div>
        </div>

        <div className="lg:w-1/2 p-12 lg:p-16">
          <h3 className="text-2xl font-bold text-blue-900 mb-8">Send us a message</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="(470) 000-0000" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Service Type</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Residential Post-Construction</option>
                <option>Commercial Cleanup</option>
                <option>Final Touch-up Service</option>
                <option>Ongoing Site Maintenance</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
              <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.02] active:scale-95">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
