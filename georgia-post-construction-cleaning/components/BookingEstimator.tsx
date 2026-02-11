
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const BookingEstimator: React.FC = () => {
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGetEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsGenerating(true);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I have a construction project in Georgia with the following details: ${description}. Please provide an estimated scope of post-construction cleaning work, a rough estimated price range (clearly stating it is an estimate), and professional cleaning recommendations.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              estimateRange: { type: Type.STRING, description: 'A estimated price range based on typical GA market rates.' },
              suggestedServices: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: 'List of cleaning steps needed.' 
              },
              recommendation: { type: Type.STRING, description: 'Expert advice for this specific project type.' }
            },
            required: ["estimateRange", "suggestedServices", "recommendation"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setResult(data);
    } catch (error) {
      console.error("Estimation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Get an AI-Powered <br/><span className="text-blue-400 underline decoration-blue-500/30">Instant Estimate</span>
          </h2>
          <p className="text-xl text-blue-100 mb-8 opacity-90">
            Tell us about your project—size, type, and current state—and our intelligent estimator will provide a rough cost range and scope of work immediately.
          </p>
          <div className="space-y-6">
             <div className="flex items-start space-x-4">
               <div className="bg-blue-800 p-3 rounded-xl mt-1">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
               </div>
               <div>
                 <h4 className="font-bold text-lg">Fast Turnaround</h4>
                 <p className="text-blue-200">Get a baseline quote in seconds, not days.</p>
               </div>
             </div>
             <div className="flex items-start space-x-4">
               <div className="bg-blue-800 p-3 rounded-xl mt-1">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
               </div>
               <div>
                 <h4 className="font-bold text-lg">Local Knowledge</h4>
                 <p className="text-blue-200">Estimates are tailored to Georgia market standards.</p>
               </div>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl text-slate-900 relative overflow-hidden">
          <form onSubmit={handleGetEstimate} className="relative z-10">
            <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Project Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 2500 sq ft residential renovation in Atlanta, needs deep cleaning of windows, floors, and drywall dust removal..."
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none mb-6"
            />
            <button
              type="submit"
              disabled={isGenerating}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center ${isGenerating ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-blue-500/20 active:scale-95'}`}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3 text-slate-400" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing Project...
                </>
              ) : 'Calculate My Estimate'}
            </button>
          </form>

          {result && (
            <div className="mt-8 pt-8 border-t border-slate-100 animate-fade-in">
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg mb-6">
                <span className="block text-sm font-bold text-blue-800 uppercase mb-1">Estimated Range</span>
                <span className="text-3xl font-extrabold text-blue-900">{result.estimateRange}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-bold text-slate-900 mb-2">Scope Checklist:</h5>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {result.suggestedServices.map((s: string, idx: number) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-2">Expert Tip:</h5>
                  <p className="text-sm text-slate-600 leading-relaxed italic">
                    "{result.recommendation}"
                  </p>
                </div>
              </div>
              <p className="mt-8 text-xs text-slate-400 text-center">
                *This is an AI-generated estimate based on typical market rates. Final pricing requires a site visit or phone consultation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingEstimator;
