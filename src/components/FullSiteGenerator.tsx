import React, { useState } from 'react';
import { Wand2, X, Loader2, Sparkles } from 'lucide-react';
import { generateFullWebsite } from '../lib/gemini';
import { ComponentData } from '../types';

interface FullSiteGeneratorProps {
  onGenerated: (components: ComponentData[]) => void;
  onClose: () => void;
}

export const FullSiteGenerator = ({ onGenerated, onClose }: FullSiteGeneratorProps) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    setIsGenerating(true);
    try {
      const components = await generateFullWebsite(prompt);
      if (components && Array.isArray(components)) {
        onGenerated(components);
      } else {
        alert("Failed to generate website. Please try a different prompt.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-white">
                <Wand2 size={24} className="text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-zinc-900">Magic Build</h2>
                <p className="text-zinc-500 text-sm">Describe your dream website and let AI build it.</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-xl transition-all">
              <X size={20} className="text-zinc-400" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Your Vision</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. A modern portfolio for a landscape photographer with a dark theme, a gallery section, and a contact form."
                className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl h-40 text-zinc-900 focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all resize-none"
                disabled={isGenerating}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="flex-1 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Generating your masterpiece...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} className="text-emerald-400" />
                    Generate Website
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        
        <div className="bg-zinc-50 p-6 border-t border-zinc-100 flex items-center justify-center gap-8">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">Powered by</span>
            <span className="text-xs font-bold text-zinc-900">Gemini 3.1 Pro</span>
          </div>
          <div className="w-px h-8 bg-zinc-200" />
          <div className="text-[10px] text-zinc-400 max-w-[200px] text-center italic">
            "The best way to predict the future is to build it."
          </div>
        </div>
      </div>
    </div>
  );
};
