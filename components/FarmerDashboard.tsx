import React, { useState, useMemo } from 'react';
import { 
  Leaf, 
  Wind, 
  TrendingUp, 
  Printer, 
  Package, 
  LogOut,
  AlertCircle,
  Check
} from 'lucide-react';
import PriceChart from './PriceChart';
import { generateChartData, INVENTORY_DATA } from '../constants';
import { InventoryItem } from '../types';

const FarmerDashboard: React.FC = () => {
  const [isTyphoon, setIsTyphoon] = useState(false);
  const [inventory, setInventory] = useState<InventoryItem[]>(INVENTORY_DATA);
  const [printingId, setPrintingId] = useState<string | null>(null);

  // Memoize data so it doesn't regenerate on every render unless typhoon state changes
  const chartData = useMemo(() => generateChartData(isTyphoon), [isTyphoon]);
  const currentPrice = 40.50;
  
  // Calculate predicted price based on last data point
  const predictedPrice = chartData[chartData.length - 1].forecast || 0;

  const handlePrint = (id: string) => {
    setPrintingId(id);
    setTimeout(() => {
        setInventory(prev => prev.map(item => 
            item.id === id ? { ...item, qrStatus: 'Printed' as const } : item
        ));
        setPrintingId(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-800">AgriTrust</span>
            <div className="hidden md:flex h-6 w-px bg-slate-200 mx-2"></div>
            <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md font-medium hidden sm:inline-block border border-slate-200">
              Benguet Chapter
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-sm text-slate-900 leading-tight">Farmer Jose</p>
              <p className="text-slate-500 text-xs">ID: BGT-8821</p>
            </div>
            <div className="h-9 w-9 bg-emerald-100 rounded-full flex items-center justify-center border border-emerald-200 text-emerald-700">
               <span className="font-bold text-sm">J</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Controls for Simulation */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full ${isTyphoon ? 'bg-amber-100' : 'bg-indigo-50'}`}>
                <Wind className={`w-6 h-6 ${isTyphoon ? 'text-amber-600' : 'text-indigo-600'}`} />
            </div>
            <div>
                <h3 className="font-bold text-slate-900">Market Conditions Simulator</h3>
                <p className="text-sm text-slate-500">Toggle to see how AI adjusts forecasts based on weather data.</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-slate-50 p-2 rounded-lg border border-slate-100">
            <span className={`text-sm font-semibold px-2 ${isTyphoon ? 'text-amber-600' : 'text-slate-400'}`}>
              {isTyphoon ? 'Warning Active' : 'Normal'}
            </span>
            <button 
              onClick={() => setIsTyphoon(!isTyphoon)}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                isTyphoon ? 'bg-amber-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition transition-transform ${
                  isTyphoon ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Hero Section: AI Price Forecaster */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Price Intelligence</h2>
                <div className="flex items-center mt-1 space-x-2">
                    <span className="text-sm font-medium text-slate-600">Cabbage - Rare Ball</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-sm text-slate-500">La Trinidad Trading Post</span>
                </div>
              </div>
              <div className="bg-white border border-slate-200 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center shadow-sm">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                 LIVE
              </div>
            </div>
            
            <div className="p-6 flex-1 min-h-[350px]">
               <PriceChart data={chartData} isTyphoon={isTyphoon} />
               <div className="mt-6 flex items-center justify-center space-x-8 text-xs font-medium text-slate-500">
                  <div className="flex items-center"><div className="w-3 h-3 bg-emerald-600 mr-2 rounded-full"></div> 30-Day History</div>
                  <div className="flex items-center"><div className="w-3 h-3 border-b-2 border-dashed border-slate-400 mr-2"></div> AI Forecast (7 Days)</div>
               </div>
            </div>
          </div>

          {/* Action/Insight Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative overflow-hidden h-full flex flex-col">
              {isTyphoon && (
                <div className="absolute -top-4 -right-4 p-4 opacity-5">
                   <AlertCircle size={150} className="text-amber-500" />
                </div>
              )}
              
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Current Market Price</h3>
                <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900 tracking-tight">₱{currentPrice.toFixed(2)}</span>
                    <span className="ml-2 text-base font-medium text-slate-500">/ kg</span>
                </div>
              </div>

              <div className="mt-8 flex-1">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">AI Recommendation</h3>
                 
                 <div className={`p-5 rounded-xl border ${isTyphoon ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
                    <div className="flex items-center space-x-3 mb-3">
                       <div className={`p-2 rounded-lg ${isTyphoon ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            <TrendingUp className="w-5 h-5" />
                       </div>
                       <span className={`text-xl font-bold ${isTyphoon ? 'text-amber-900' : 'text-emerald-900'}`}>
                         {isTyphoon ? 'HOLD STRONG' : 'HOLD STOCK'}
                       </span>
                    </div>
                    <p className={`text-sm leading-relaxed ${isTyphoon ? 'text-amber-800' : 'text-emerald-800'}`}>
                      {isTyphoon 
                        ? `Incoming Typhoon signals indicate supply disruption. Prices predicted to spike to ₱${predictedPrice.toFixed(0)}/kg by Friday.`
                        : `Do not sell to middlemen yet. Market is trending up gently. Projected ₱${predictedPrice.toFixed(0)}/kg in 3 days.`
                      }
                    </p>
                 </div>
              </div>

              <button className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-slate-200 active:scale-[0.98]">
                View Buyers & Offers
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Section: Inventory */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
                    <Package size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Batch Inventory</h3>
            </div>
            <button className="text-sm text-emerald-600 font-semibold hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-lg transition-colors">
                + New Harvest
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50/80 text-slate-500 font-semibold uppercase tracking-wider text-xs border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Batch ID</th>
                  <th className="px-6 py-4">Crop Type</th>
                  <th className="px-6 py-4">Harvest Date</th>
                  <th className="px-6 py-4">Volume</th>
                  <th className="px-6 py-4">QR Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 font-mono font-medium text-slate-700 text-xs">{item.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{item.cropType}</td>
                    <td className="px-6 py-4">{item.harvestDate}</td>
                    <td className="px-6 py-4">{item.volume}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${
                        item.qrStatus === 'Printed' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                        item.qrStatus === 'Generated' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                        'bg-amber-50 text-amber-700 border-amber-100'
                      }`}>
                         {item.qrStatus === 'Printed' && <Check size={12} className="mr-1" />}
                         {item.qrStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button 
                         onClick={() => handlePrint(item.id)}
                         disabled={item.qrStatus === 'Printed' || printingId === item.id}
                         className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                             item.qrStatus === 'Printed' 
                                ? 'text-slate-300 cursor-not-allowed'
                                : printingId === item.id
                                    ? 'bg-slate-100 text-slate-500'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:text-emerald-600 hover:border-emerald-200 shadow-sm'
                         }`}
                       >
                          {printingId === item.id ? (
                              <>
                                <div className="w-3 h-3 border-2 border-slate-400 border-t-transparent rounded-full animate-spin mr-1"></div>
                                <span>Printing...</span>
                              </>
                          ) : item.qrStatus === 'Printed' ? (
                              <span>Printed</span>
                          ) : (
                              <>
                                <Printer size={14} className="mr-1" />
                                <span>Print QR</span>
                              </>
                          )}
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FarmerDashboard;