import React from 'react';
import { AnalysisResult } from '../types';
import { motion } from 'motion/react';
import { Droplets, Waves, Scale, Activity, PieChart, Info } from 'lucide-react';
import { PieChart as RePie, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisResultCardProps {
  result: AnalysisResult;
  imageSrc: string;
}

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({ result, imageSrc }) => {
  const data = [
    { name: 'Carbs', value: result.nutrients.carbs, color: '#10b981' },
    { name: 'Protein', value: result.nutrients.protein, color: '#3b82f6' },
    { name: 'Fiber', value: result.nutrients.fiber, color: '#f59e0b' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100 flex flex-col md:flex-row"
    >
      {/* Segmented Image Preview */}
      <div className="w-full md:w-1/3 bg-slate-50 relative overflow-hidden group">
        <div className="aspect-square relative">
          <img 
            src={imageSrc} 
            alt={result.name}
            className="w-full h-full object-cover opacity-40 grayscale-[0.5]"
            referrerPolicy="no-referrer"
          />
          {/* Highlighted Region (Simulated) */}
          <div 
            className="absolute border-4 border-emerald-500 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            style={{
              left: `${result.boundingBox.x / 10}%`,
              top: `${result.boundingBox.y / 10}%`,
              width: `${result.boundingBox.width / 10}%`,
              height: `${result.boundingBox.height / 10}%`,
            }}
          >
            <div className="absolute -top-8 left-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-t-lg whitespace-nowrap">
              {result.name} ({(result.confidence * 100).toFixed(0)}%)
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{result.name}</h2>
            <p className="text-slate-400 font-mono text-xs uppercase tracking-widest mt-1">Instance Analysis Complete</p>
          </div>
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl flex items-center gap-2 font-semibold">
            <Activity size={18} />
            {Math.round(result.nutrients.calories)} kcal
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
              <Waves size={24} />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-600/60 mb-0.5">Surface Texture</div>
              <div className="text-2xl font-black text-emerald-900 leading-none">{result.texture}</div>
            </div>
          </div>
          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
              <Droplets size={24} />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600/60 mb-0.5">Moisture Content</div>
              <div className="text-2xl font-black text-blue-900 leading-none">{result.moisture}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-slate-400 mb-1">
              <Scale size={14} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Estimated Weight</span>
            </div>
            <div className="text-lg font-bold text-slate-700">{Math.round(result.estimatedWeight)}g</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-slate-400 mb-1">
              <PieChart size={14} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Estimated Volume</span>
            </div>
            <div className="text-lg font-bold text-slate-700">{Math.round(result.estimatedVolume)}cm³</div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info size={16} className="text-emerald-500" />
              Nutritional Breakdown
            </h3>
            <div className="space-y-3">
              {data.map((item) => (
                <div key={item.name} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>{item.name}</span>
                    <span>{item.value}g</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((item.value / 30) * 100, 100)}%` }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RePie>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePie>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
