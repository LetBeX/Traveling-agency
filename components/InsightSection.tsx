
import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { AIInsight } from '../types';

interface InsightSectionProps {
  insight: AIInsight | null;
  loading: boolean;
}

const InsightSection: React.FC<InsightSectionProps> = ({ insight, loading }) => {
  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-orange-400">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="text-lg font-medium">Gathering insights from Discovery Archives...</p>
      </div>
    );
  }

  if (!insight) return null;

  return (
    <div className="max-w-4xl mx-auto my-16 px-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 p-2 rounded-lg text-white">
            <Sparkles size={24} />
          </div>
          <span className="text-orange-400 font-bold tracking-widest uppercase text-sm">
            AI DISCOVERY INSIGHT
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {insight.title}
        </h2>
        
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          {insight.content}
        </p>

        <div className="bg-orange-600/10 border-l-4 border-orange-500 p-6 rounded-r-xl">
          <h4 className="text-orange-500 font-bold mb-2 uppercase tracking-wide text-xs">DID YOU KNOW?</h4>
          <p className="text-white text-lg italic font-medium">
            "{insight.fact}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default InsightSection;
