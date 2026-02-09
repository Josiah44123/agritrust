import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Truck, 
  Store, 
  AlertTriangle, 
  ShieldAlert,
  Search,
  ChevronLeft
} from 'lucide-react';
import { JOURNEY_DATA } from '../constants';

const ConsumerView: React.FC = () => {
  const [isFake, setIsFake] = useState(false);
  const [showReportSuccess, setShowReportSuccess] = useState(false);

  const handleReport = () => {
    setShowReportSuccess(true);
    setTimeout(() => setShowReportSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-200 flex justify-center items-center py-8">
      {/* Mobile Device Simulation Frame */}
      <div className="w-full max-w-[360px] bg-white rounded-[2.5rem] shadow-2xl border-[8px] border-slate-900 overflow-hidden relative flex flex-col h-[780px]">
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-50 flex justify-center items-center">
             <div className="w-16 h-4 rounded-full bg-slate-900/50"></div>
        </div>

        {/* App Header */}
        <div className="bg-white/80 backdrop-blur-md pt-12 pb-4 px-6 border-b border-slate-100 sticky top-0 z-40 flex items-center justify-between">
           <div className="flex items-center gap-2">
             <div className="bg-slate-100 p-1 rounded-lg">
                <ChevronLeft size={20} className="text-slate-600" />
             </div>
           </div>
           <span className="font-bold text-slate-800 tracking-tight">Scan Result</span>
           <Search size={20} className="text-slate-400" />
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-50 pb-24 scrollbar-hide">
          
          {/* Status Hero */}
          <div className="pt-8 pb-10 px-6 text-center bg-white rounded-b-[2rem] shadow-sm mb-6">
             <div className={`relative w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 transition-colors duration-500 ${isFake ? 'bg-red-50' : 'bg-emerald-50'}`}>
                {isFake ? (
                  <>
                    <div className="absolute inset-0 rounded-full bg-red-400 opacity-20 animate-ping"></div>
                    <ShieldAlert size={48} className="text-red-500 relative z-10" />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 rounded-full bg-emerald-400 opacity-20 animate-pulse"></div>
                    <ShieldCheck size={48} className="text-emerald-500 relative z-10" />
                  </>
                )}
             </div>
             
             <h1 className={`text-2xl font-extrabold tracking-tight mb-2 ${isFake ? 'text-red-600' : 'text-emerald-700'}`}>
                {isFake ? 'Verification Failed' : 'Verified Authentic'}
             </h1>
             
             <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${isFake ? 'bg-red-50 text-red-700 border-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                {isFake ? 'ORIGIN MISMATCH' : 'BENGUET ORIGIN'}
             </div>
          </div>

          {!isFake ? (
            <div className="px-5 space-y-6">
              {/* Product Card */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex gap-4 items-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=200" alt="Broccoli" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-amber-500 mb-1 uppercase tracking-wider">Premium Grade A</div>
                    <h2 className="text-lg font-bold text-slate-800 leading-tight">Highland Broccoli</h2>
                    <div className="mt-1 text-xs text-slate-500 flex items-center">
                        <MapPin size={10} className="mr-1" /> La Trinidad, Benguet
                    </div>
                  </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5 pl-1">Supply Chain Journey</h3>
                
                <div className="space-y-0 relative pl-4">
                  {/* Vertical Guide Line */}
                  <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-emerald-200 to-slate-200"></div>

                  {JOURNEY_DATA.map((step, index) => (
                    <div key={index} className="relative z-10 flex gap-4 mb-6 last:mb-0 group">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-7 h-7 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-emerald-600 shadow-sm z-20 relative">
                          {step.iconType === 'harvest' && <MapPin size={12} />}
                          {step.iconType === 'transport' && <Truck size={12} />}
                          {step.iconType === 'market' && <Store size={12} />}
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] flex-1 hover:border-emerald-200 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">{step.title}</h4>
                            <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">{step.date.split(',')[0]}</span>
                        </div>
                        <p className="text-xs text-slate-500 mb-2">{step.location}</p>
                        
                        {step.iconType === 'harvest' && (
                           <div className="mt-3 flex items-center gap-2 pt-3 border-t border-slate-50">
                              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-700">J</div>
                              <span className="text-xs font-medium text-slate-700">Farmer Jose</span>
                              <div className="ml-auto text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Verified</div>
                           </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Fake State */
            <div className="px-6">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center">
                  <h3 className="font-bold text-red-900 mb-2">Warning: Potential Smuggling</h3>
                  <p className="text-sm text-red-700 leading-relaxed mb-6">
                    This QR code format is invalid and does not exist in the Department of Agriculture database. This item may be unsafe.
                  </p>
                  <div className="bg-white/50 rounded-lg p-3 text-xs text-red-800 font-mono break-all border border-red-100">
                    ID: INVALID_BATCH_88291
                  </div>
              </div>
            </div>
          )}

        </div>

        {/* Floating Action Button area */}
        <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur-xl border-t border-slate-200 p-5 z-20 pb-8">
            {showReportSuccess ? (
                <div className="w-full py-3 rounded-xl bg-green-600 text-white font-bold flex items-center justify-center animate-in fade-in slide-in-from-bottom-4">
                    <ShieldCheck size={18} className="mr-2" /> Report Sent Successfully
                </div>
            ) : (
                <button 
                    onClick={handleReport}
                    className={`w-full py-3.5 rounded-xl font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
                    isFake 
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-200' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-200'
                    }`}
                >
                    <AlertTriangle size={18} />
                    {isFake ? 'Report Suspicious Product' : 'Report Quality Issue'}
                </button>
            )}
            
            <button 
            onClick={() => setIsFake(!isFake)}
            className="w-full mt-3 text-xs text-slate-400 font-medium hover:text-slate-600"
            >
                {isFake ? 'Tap to Reset Demo' : 'Tap to Simulate Fake Code'}
            </button>
        </div>

      </div>
    </div>
  );
};

export default ConsumerView;