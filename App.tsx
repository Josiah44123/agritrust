import React, { useState } from 'react';
import FarmerDashboard from './components/FarmerDashboard';
import ConsumerView from './components/ConsumerView';
import LandingPage from './components/LandingPage';
import { ViewMode } from './types';
import { Smartphone, Monitor, Home } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.LANDING);

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* View Switcher / Home Button */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 p-2 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-200 transition-all hover:scale-105">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center mb-1">Navigation</p>
        
        <button
          onClick={() => setCurrentView(ViewMode.LANDING)}
          className={`p-3 rounded-xl flex items-center gap-2 transition-all ${
            currentView === ViewMode.LANDING
              ? 'bg-slate-800 text-white shadow-lg shadow-slate-300'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
          }`}
          title="Home Page"
        >
          <Home size={20} />
          {currentView === ViewMode.LANDING && <span className="text-sm font-medium pr-2">Home</span>}
        </button>

        <button
          onClick={() => setCurrentView(ViewMode.FARMER)}
          className={`p-3 rounded-xl flex items-center gap-2 transition-all ${
            currentView === ViewMode.FARMER
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
          }`}
          title="Farmer Dashboard"
        >
          <Monitor size={20} />
          {currentView === ViewMode.FARMER && <span className="text-sm font-medium pr-2">Farmer</span>}
        </button>
        
        <button
          onClick={() => setCurrentView(ViewMode.CONSUMER)}
          className={`p-3 rounded-xl flex items-center gap-2 transition-all ${
            currentView === ViewMode.CONSUMER
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
          }`}
          title="Consumer View"
        >
          <Smartphone size={20} />
          {currentView === ViewMode.CONSUMER && <span className="text-sm font-medium pr-2">Consumer</span>}
        </button>
      </div>

      {/* Render selected view */}
      {currentView === ViewMode.LANDING && <LandingPage onNavigate={setCurrentView} />}
      {currentView === ViewMode.FARMER && <FarmerDashboard />}
      {currentView === ViewMode.CONSUMER && <ConsumerView />}
    </div>
  );
};

export default App;