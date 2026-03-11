import React from 'react';
import { ComponentData, ComponentStyles } from '../types';
import { Settings, Type, Layout, Palette, Trash2 } from 'lucide-react';

interface PropertiesPanelProps {
  component: ComponentData | null;
  onUpdate: (id: string, updates: Partial<ComponentData>) => void;
  onDelete: (id: string) => void;
}

export const PropertiesPanel = ({ component, onUpdate, onDelete }: PropertiesPanelProps) => {
  if (!component) {
    return (
      <div className="w-80 bg-zinc-50 border-l border-zinc-200 h-full p-6 flex flex-col items-center justify-center text-zinc-400 text-center">
        <Settings size={32} className="mb-4 opacity-20" />
        <p className="text-sm">Select a component to edit its properties</p>
      </div>
    );
  }

  const handleStyleChange = (key: keyof ComponentStyles, value: string) => {
    onUpdate(component.id, {
      styles: { ...component.styles, [key]: value }
    });
  };

  const handleContentChange = (value: string) => {
    onUpdate(component.id, { content: value });
  };

  return (
    <div className="w-80 bg-zinc-50 border-l border-zinc-200 h-full overflow-y-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">Properties</h2>
        <button 
          onClick={() => onDelete(component.id)}
          className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-8">
        {/* Content Section */}
        {['text', 'button', 'input'].includes(component.type) && (
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest">
              <Type size={14} /> Content
            </label>
            <textarea
              value={component.content || ''}
              onChange={(e) => handleContentChange(e.target.value)}
              className="w-full p-3 bg-white border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all"
              rows={3}
            />
          </div>
        )}

        {/* Layout Section */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <Layout size={14} /> Layout
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 font-medium">Padding</span>
              <input
                type="text"
                value={component.styles.padding || ''}
                onChange={(e) => handleStyleChange('padding', e.target.value)}
                placeholder="1rem"
                className="w-full p-2 bg-white border border-zinc-200 rounded-lg text-xs outline-none"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 font-medium">Margin</span>
              <input
                type="text"
                value={component.styles.margin || ''}
                onChange={(e) => handleStyleChange('margin', e.target.value)}
                placeholder="0"
                className="w-full p-2 bg-white border border-zinc-200 rounded-lg text-xs outline-none"
              />
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <Palette size={14} /> Appearance
          </label>
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 font-medium">Background Color</span>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={component.styles.backgroundColor || '#ffffff'}
                  onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border-none p-0"
                />
                <input
                  type="text"
                  value={component.styles.backgroundColor || ''}
                  onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                  placeholder="#ffffff"
                  className="flex-1 p-2 bg-white border border-zinc-200 rounded-lg text-xs outline-none"
                />
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 font-medium">Text Color</span>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={component.styles.color || '#000000'}
                  onChange={(e) => handleStyleChange('color', e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border-none p-0"
                />
                <input
                  type="text"
                  value={component.styles.color || ''}
                  onChange={(e) => handleStyleChange('color', e.target.value)}
                  placeholder="#000000"
                  className="flex-1 p-2 bg-white border border-zinc-200 rounded-lg text-xs outline-none"
                />
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 font-medium">Border Radius</span>
              <input
                type="text"
                value={component.styles.borderRadius || ''}
                onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
                placeholder="0.5rem"
                className="w-full p-2 bg-white border border-zinc-200 rounded-lg text-xs outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
