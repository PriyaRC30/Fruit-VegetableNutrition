import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisResultCard } from './components/AnalysisResult';
import { NutrientSearch } from './components/NutrientSearch';
import { analyzeImage } from './services/analysisService';
import { AnalysisResult } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Apple, Search, Info, Loader2, RefreshCw, ChevronDown } from 'lucide-react';

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'analyzer' | 'database'>('analyzer');

  const handleImageSelect = async (base64: string) => {
    setImage(base64);
    setIsAnalyzing(true);
    try {
      const analysisResults = await analyzeImage(base64);
      setResults(analysisResults);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-bottom border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Apple size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">NutriScan <span className="text-emerald-500">AI</span></span>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-2xl">
            <button 
              onClick={() => setActiveTab('analyzer')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'analyzer' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Analyzer
            </button>
            <button 
              onClick={() => setActiveTab('database')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'database' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Database
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'analyzer' ? (
            <motion.div 
              key="analyzer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-12"
            >
              {!image ? (
                <div className="text-center space-y-8 py-12">
                  <div className="max-w-2xl mx-auto space-y-4">
                    <h1 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight leading-[1.1]">
                      Know your food, <br />
                      <span className="text-emerald-500">one scan at a time.</span>
                    </h1>
                    <p className="text-lg text-slate-500 max-w-lg mx-auto leading-relaxed">
                      Upload an image of your fruits and vegetables to get instant nutritional analysis, texture, and weight estimation.
                    </p>
                  </div>
                  <ImageUploader onImageSelect={handleImageSelect} isAnalyzing={isAnalyzing} />
                  
                  <div className="flex flex-wrap justify-center gap-8 pt-12">
                    {[
                      { label: 'Instance Segmentation', desc: 'Detect multiple objects' },
                      { label: 'Feature Extraction', desc: 'Texture & Moisture' },
                      { label: 'Nutrient Mapping', desc: 'Local database lookup' }
                    ].map((feature) => (
                      <div key={feature.label} className="text-left border-l-2 border-emerald-500 pl-4">
                        <div className="text-sm font-bold text-slate-800 uppercase tracking-widest">{feature.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{feature.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <button 
                      onClick={reset}
                      className="flex items-center gap-2 px-6 py-2 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-50 transition-all shadow-sm"
                    >
                      <RefreshCw size={18} className={isAnalyzing ? 'animate-spin' : ''} />
                      New Scan
                    </button>
                    <div className="text-slate-400 font-mono text-xs uppercase tracking-widest">
                      {isAnalyzing ? 'Processing AI Pipeline...' : `${results.length} Objects Detected`}
                    </div>
                  </div>

                  {isAnalyzing && (
                    <div className="flex flex-col items-center justify-center py-24 gap-6">
                      <div className="relative">
                        <div className="w-24 h-24 border-4 border-emerald-100 rounded-full animate-pulse" />
                        <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500 animate-spin" size={48} />
                      </div>
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Analyzing Image</h3>
                        <p className="text-slate-400">Running instance segmentation and feature extraction...</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-8">
                    {results.map((result) => (
                      <AnalysisResultCard key={result.id} result={result} imageSrc={image} />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="database"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <NutrientSearch />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <div className="w-8 h-8 bg-slate-400 rounded-lg flex items-center justify-center text-white">
              <Apple size={18} />
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-800">NutriScan AI System</span>
          </div>
          <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Offline Dataset v1.0</span>
            <span>Academic Project</span>
            <span>2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
