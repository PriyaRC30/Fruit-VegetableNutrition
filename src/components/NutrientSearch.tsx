import React, { useState, useMemo } from 'react';
import { Search, Filter, ChevronRight, Apple, Carrot, Citrus, Banana } from 'lucide-react';
import { NutritionData } from '../types';
import nutritionDataRaw from '../data/nutrition.json';

const nutritionData = nutritionDataRaw as NutritionData[];

export const NutrientSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'high-protein' | 'low-sugar' | 'high-fiber'>('all');

  const filteredData = useMemo(() => {
    return nutritionData.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;

      switch (filter) {
        case 'high-protein': return item.protein > 1.5;
        case 'low-sugar': return item.sugar < 5;
        case 'high-fiber': return item.fiber > 2.5;
        default: return true;
      }
    });
  }, [searchTerm, filter]);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Nutrient Database</h2>
          <p className="text-slate-400 text-sm">Search and filter local nutrition data (per 100g)</p>
        </div>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search fruits or vegetables..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { id: 'all', label: 'All Foods', icon: <Search size={14} /> },
          { id: 'high-protein', label: 'High Protein', icon: <Activity size={14} /> },
          { id: 'low-sugar', label: 'Low Sugar', icon: <Waves size={14} /> },
          { id: 'high-fiber', label: 'High Fiber', icon: <Filter size={14} /> },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all
              ${filter === f.id 
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredData.map((item) => (
          <div 
            key={item.name}
            className="group bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-white hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-500 shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                {item.name === 'Apple' ? <Apple size={20} /> : 
                 item.name === 'Carrot' ? <Carrot size={20} /> : 
                 item.name === 'Orange' ? <Citrus size={20} /> : 
                 <Banana size={20} />}
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-slate-800">{item.calories}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">kcal</div>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-4">{item.name}</h3>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center">
                <div className="text-xs font-bold text-slate-700">{item.protein}g</div>
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Protein</div>
              </div>
              <div className="text-center">
                <div className="text-xs font-bold text-slate-700">{item.carbs}g</div>
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Carbs</div>
              </div>
              <div className="text-center">
                <div className="text-xs font-bold text-slate-700">{item.fiber}g</div>
                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Fiber</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Activity = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);

const Waves = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
);
