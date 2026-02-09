import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea
} from 'recharts';
import { PriceDataPoint } from '../types';

interface PriceChartProps {
  data: PriceDataPoint[];
  isTyphoon: boolean;
}

const PriceChart: React.FC<PriceChartProps> = ({ data, isTyphoon }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const isForecast = payload[0].payload.isForecast;
      const value = payload[0].value;
      
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
          <p className="text-sm font-semibold text-slate-700">{label}</p>
          <p className="text-lg font-bold text-emerald-600">₱{value?.toFixed(2)}/kg</p>
          {isForecast && (
            <div className={`mt-2 text-xs p-2 rounded ${isTyphoon ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-800'}`}>
              <strong>AI Prediction:</strong>
              <br />
              {isTyphoon 
                ? "+15% Surge expected (Typhoon Warning)" 
                : "Market stable. Slight upward trend."}
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#64748b' }} 
            axisLine={false}
            tickLine={false}
            unit="₱"
          />
          <Tooltip content={<CustomTooltip />} />
          
          {/* Historical Line */}
          <Line
            type="monotone"
            dataKey="price"
            stroke="#059669" // Emerald 600
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#059669' }}
          />

          {/* Forecast Line */}
          <Line
            type="monotone"
            dataKey="forecast"
            stroke={isTyphoon ? "#d97706" : "#3b82f6"} // Amber 600 or Blue 500
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
            activeDot={{ r: 6, fill: isTyphoon ? "#d97706" : "#3b82f6" }}
          />

          {isTyphoon && (
             <ReferenceArea x1="Oct 23" x2="Oct 27" strokeOpacity={0.3} fill="#fef3c7" fillOpacity={0.3} />
          )}

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;