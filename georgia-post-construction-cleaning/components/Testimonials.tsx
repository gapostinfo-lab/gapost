
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Mark Henderson",
      role: "Project Manager, GA Builds",
      content: "After a 30-unit apartment renovation, Georgia Cleaning transformed the site in under 48 hours. Their attention to window tracks and cabinet interiors is unmatched.",
      rating: 5
    },
    {
      name: "Sarah Jenkins",
      role: "Homeowner",
      content: "Post-remodel dust was everywhere. They came in and somehow got rid of all the drywall dust. My house feels cleaner than before we started construction!",
      rating: 5
    },
    {
      name: "Jameson Logistics",
      role: "Commercial Client",
      content: "We've used them for three warehouse build-outs. Professional, on time, and they work around our scheduling constraints. Best in the business.",
      rating: 5
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2">Success Stories</h2>
        <p className="text-4xl font-extrabold text-blue-900">What Our Clients Say</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((r, i) => (
          <div key={i} className="bg-slate-50 p-8 rounded-3xl relative">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <p className="text-slate-700 italic mb-6 leading-relaxed">"{r.content}"</p>
            <div>
              <p className="font-bold text-blue-900">{r.name}</p>
              <p className="text-sm text-slate-500">{r.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
