import React from 'react';
import { ViewMode } from '../types';
import { 
  ShieldAlert, 
  TrendingDown, 
  Sprout, 
  ArrowRight, 
  Smartphone, 
  Monitor, 
  CheckCircle2,
  Lock
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (mode: ViewMode) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Hero Section */}
      <div className="relative bg-[#0f172a] overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at 2px 2px, #34d399 1px, transparent 0)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/50 border border-emerald-700/50 text-emerald-400 text-xs font-medium mb-6 uppercase tracking-wider backdrop-blur-md">
              <Lock size={12} /> Secure Supply Chain Protocol
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Defending Local Agriculture from <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Smuggling & Volatility</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
              AgriTrust protects Filipino farmers by digitizing crop inventory, forecasting market prices with AI, and verifying produce origin to block smuggled goods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onNavigate(ViewMode.FARMER)}
                className="group px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2"
              >
                <Monitor size={20} />
                Launch Farmer Dashboard
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate(ViewMode.CONSUMER)}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Smartphone size={20} />
                Simulate Consumer Scan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* The Problem Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why AgriTrust?</h2>
            <p className="mt-4 text-slate-500">Addressing the critical threats to the agricultural economy.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-100 hover:shadow-xl hover:shadow-red-100/50 transition-all group">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Illegal Smuggling</h3>
              <p className="text-slate-600 leading-relaxed">
                Untracked foreign vegetables flood the market, crashing prices and bankrupting local Benguet farmers.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-100 hover:shadow-xl hover:shadow-amber-100/50 transition-all group">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
                <TrendingDown size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Price Manipulation</h3>
              <p className="text-slate-600 leading-relaxed">
                Middlemen exploit lack of data. Our AI predicts real market value, empowering farmers to hold or sell at the right time.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-100/50 transition-all group">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <Sprout size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Origin Verification</h3>
              <p className="text-slate-600 leading-relaxed">
                Consumers can't distinguish fresh local crops from frozen imports. Our QR passport proves 100% local origin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Role Selection / Details Section */}
      <div className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 gap-12">
              
              {/* Farmer Side */}
              <div className="relative group cursor-pointer" onClick={() => onNavigate(ViewMode.FARMER)}>
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative h-full bg-white ring-1 ring-gray-900/5 rounded-xl p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                     <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">For Producers</span>
                     <Monitor className="text-slate-300 group-hover:text-emerald-600 transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Command Center</h3>
                  <p className="text-slate-600 mb-6">
                    A comprehensive dashboard for farmers to track crop batches and receive AI-driven pricing advice.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-emerald-500 mr-2" /> AI Price Forecasting (Typhoon awareness)
                    </li>
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-emerald-500 mr-2" /> QR Batch Generation
                    </li>
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-emerald-500 mr-2" /> Middleman Negotiation Power
                    </li>
                  </ul>
                  <div className="text-emerald-600 font-semibold flex items-center text-sm group-hover:translate-x-2 transition-transform">
                    Enter Dashboard <ArrowRight size={16} className="ml-1" />
                  </div>
                </div>
              </div>

              {/* Consumer Side */}
              <div className="relative group cursor-pointer" onClick={() => onNavigate(ViewMode.CONSUMER)}>
                <div className="absolute -inset-1 bg-gradient-to-r from-slate-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative h-full bg-white ring-1 ring-gray-900/5 rounded-xl p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                     <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">For Consumers</span>
                     <Smartphone className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Trust Scanner</h3>
                  <p className="text-slate-600 mb-6">
                    A mobile-first verification tool. Scan any vegetable pack to trace its journey from soil to shelf.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-indigo-500 mr-2" /> Instant Smuggling Detection
                    </li>
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-indigo-500 mr-2" /> Farm-to-Table Timeline
                    </li>
                    <li className="flex items-center text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-indigo-500 mr-2" /> Report Suspicious Goods
                    </li>
                  </ul>
                  <div className="text-indigo-600 font-semibold flex items-center text-sm group-hover:translate-x-2 transition-transform">
                    Try Verification <ArrowRight size={16} className="ml-1" />
                  </div>
                </div>
              </div>

           </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
           <div className="text-slate-400 text-sm mb-4 md:mb-0">
             &copy; 2024 AgriTrust Philippines. <span className="text-slate-600">Built for the Department of Agriculture Hackathon.</span>
           </div>
           <div className="flex space-x-6">
              <span className="text-slate-500 hover:text-white cursor-pointer transition-colors text-sm">Privacy</span>
              <span className="text-slate-500 hover:text-white cursor-pointer transition-colors text-sm">Terms</span>
              <span className="text-slate-500 hover:text-white cursor-pointer transition-colors text-sm">Contact</span>
           </div>
        </div>
      </div>

    </div>
  );
};

export default LandingPage;