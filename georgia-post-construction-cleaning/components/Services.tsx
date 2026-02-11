
import React from 'react';

const Services: React.FC = () => {
  const serviceList = [
    {
      title: "Debris Removal",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
      points: ["Bulk waste clearing", "Site organization", "Hazardous sorting"]
    },
    {
      title: "Final Floor Prep",
      img: "https://images.unsplash.com/photo-1621905252507-b354bc24eeaf?q=80&w=2070&auto=format&fit=crop",
      points: ["Waxing & Buffing", "Carpet deep clean", "Concrete sealing"]
    },
    {
      title: "Detail Dusting",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
      points: ["HEPA air filtration", "Wall scrubbing", "Ceiling fixture cleaning"]
    },
    {
      title: "Commercial Build-Outs",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop",
      points: ["Office suites", "Retail spaces", "Industrial warehouses"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2">Our Services</h2>
          <p className="text-4xl font-extrabold text-blue-900">Specialized Solutions</p>
        </div>
        <p className="text-slate-500 max-w-md mt-4 md:mt-0">
          We handle everything from the initial rough-in cleanup to the final touch-up before the client arrives.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {serviceList.map((s, i) => (
          <div key={i} className="flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
            <div className="md:w-1/2 overflow-hidden">
              <img 
                src={s.img} 
                alt={s.title} 
                className="h-64 md:h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{s.title}</h3>
              <ul className="space-y-3">
                {s.points.map((p, j) => (
                  <li key={j} className="flex items-center text-slate-600">
                    <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs mr-3 font-bold">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
