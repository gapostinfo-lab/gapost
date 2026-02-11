
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 border border-blue-400/30 px-3 py-1 rounded-full text-sm font-semibold mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            <span>Serving All of Georgia for 5+ Years</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Pristine Finish for Your <span className="text-blue-400">Post-Construction</span> Projects
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed">
            From industrial sites to residential renovations, we provide professional-grade cleaning that turns construction sites into move-in ready spaces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="tel:4702726552"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-xl shadow-2xl flex items-center justify-center transition-all hover:-translate-y-1 active:scale-95"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Book Now: (470) 272-6552
            </a>
            <a 
              href="#quote"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg font-bold rounded-xl flex items-center justify-center transition-all hover:bg-white hover:text-blue-900"
            >
              Get a Free Quote
            </a>
          </div>
          <div className="mt-12 flex items-center space-x-8 text-sm font-semibold text-slate-300">
            <div className="flex items-center">
              <span className="text-blue-400 mr-2 text-xl">✓</span> Commercial & Residential
            </div>
            <div className="flex items-center">
              <span className="text-blue-400 mr-2 text-xl">✓</span> Fully Insured
            </div>
            <div className="flex items-center">
              <span className="text-blue-400 mr-2 text-xl">✓</span> 24/7 Support
            </div>
          </div>
        </div>
      </div>

      {/* Stats Floating Panel */}
      <div className="hidden lg:block absolute bottom-0 right-0 p-8">
        <div className="bg-white p-6 rounded-tl-3xl shadow-2xl flex space-x-12">
          <div>
            <div className="text-3xl font-bold text-blue-900">500+</div>
            <div className="text-slate-500 text-sm">Projects Finished</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-900">5+</div>
            <div className="text-slate-500 text-sm">Years in GA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-900">100%</div>
            <div className="text-slate-500 text-sm">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
