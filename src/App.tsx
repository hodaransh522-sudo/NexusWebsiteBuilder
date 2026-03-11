import React, { useState, useCallback } from 'react';
import { DndContext, DragEndEvent, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { PropertiesPanel } from './components/PropertiesPanel';
import { AIAssistant } from './components/AIAssistant';
import { FullSiteGenerator } from './components/FullSiteGenerator';
import { ComponentData, ComponentType } from './types';
import { Layout, Eye, Save, Share2, ChevronLeft, ChevronRight, Wand2 } from 'lucide-react';

export default function App() {
  const [components, setComponents] = useState<ComponentData[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [showMagicBuild, setShowMagicBuild] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && over.id === 'canvas-root') {
      const type = active.data.current?.type as ComponentType;
      if (type) {
        const newComponent: ComponentData = {
          id: `comp-${Date.now()}`,
          type,
          content: type === 'text' ? 'New Text' : type === 'button' ? 'Button' : '',
          styles: {
            padding: type === 'container' ? '2rem' : '0.5rem',
            margin: '0',
            borderRadius: '0.5rem',
            backgroundColor: type === 'button' ? '#18181b' : 'transparent',
            color: type === 'button' ? '#ffffff' : '#000000',
          },
          children: type === 'container' ? [] : undefined
        };
        setComponents(prev => [...prev, newComponent]);
        setSelectedId(newComponent.id);
      }
    }
  };

  const updateComponent = useCallback((id: string, updates: Partial<ComponentData>) => {
    setComponents(prev => prev.map(comp => {
      if (comp.id === id) return { ...comp, ...updates };
      if (comp.children) {
        return { ...comp, children: comp.children.map(child => child.id === id ? { ...child, ...updates } : child) };
      }
      return comp;
    }));
  }, []);

  const deleteComponent = useCallback((id: string) => {
    setComponents(prev => prev.filter(comp => comp.id !== id));
    setSelectedId(null);
  }, []);

  const addAIComponent = (component: ComponentData) => {
    setComponents(prev => [...prev, component]);
    setSelectedId(component.id);
  };

  const handleMagicBuild = (generatedComponents: ComponentData[]) => {
    setComponents(generatedComponents);
    setShowMagicBuild(false);
    setSelectedId(null);
  };

  const handlePublish = async () => {
    if (components.length === 0) return;
    setIsSaving(true);
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `Site-${Date.now()}`,
          data: components
        })
      });
      if (response.ok) {
        alert("Website published successfully!");
      } else {
        alert("Failed to publish website.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred during publishing.");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedComponent = components.find(c => c.id === selectedId) || 
    components.flatMap(c => c.children || []).find(c => c.id === selectedId) || null;

  return (
    <div className="h-screen flex flex-col bg-zinc-100 font-sans text-zinc-900 overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white font-bold text-xl">N</div>
          <div>
            <h1 className="text-sm font-bold leading-none">Nexus Builder</h1>
            <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider mt-1">Project: My Website</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowMagicBuild(true)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-lg hover:bg-emerald-100 transition-all border border-emerald-100"
          >
            <Wand2 size={16} /> Magic Build
          </button>
          <div className="w-px h-4 bg-zinc-200 mx-2" />
          <button 
            onClick={() => setIsPreview(!isPreview)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-lg transition-all"
          >
            <Eye size={16} /> {isPreview ? 'Edit' : 'Preview'}
          </button>
          <div className="w-px h-4 bg-zinc-200 mx-2" />
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-lg transition-all">
            <Save size={16} /> Save
          </button>
          <button 
            onClick={handlePublish}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white text-sm font-bold rounded-lg hover:bg-zinc-800 shadow-sm transition-all disabled:opacity-50"
          >
            <Share2 size={16} /> {isSaving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {!isPreview && <Sidebar />}
        
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* Toolbar */}
          {!isPreview && (
            <div className="h-12 bg-white border-b border-zinc-200 flex items-center justify-center gap-4 px-4">
              <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                <button className="p-1.5 text-zinc-500 hover:text-zinc-900 hover:bg-white rounded-md transition-all"><ChevronLeft size={16} /></button>
                <button className="p-1.5 text-zinc-500 hover:text-zinc-900 hover:bg-white rounded-md transition-all"><ChevronRight size={16} /></button>
              </div>
              <div className="w-px h-4 bg-zinc-200" />
              <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                <button className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-900 bg-white rounded-md shadow-sm">Desktop</button>
                <button className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 rounded-md transition-all">Tablet</button>
                <button className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 rounded-md transition-all">Mobile</button>
              </div>
            </div>
          )}

          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <Canvas 
              components={components} 
              selectedId={selectedId} 
              onSelect={setSelectedId} 
            />
          </DndContext>
        </main>

        {!isPreview && (
          <PropertiesPanel 
            component={selectedComponent} 
            onUpdate={updateComponent} 
            onDelete={deleteComponent}
          />
        )}
      </div>

      {/* AI Assistant */}
      {!isPreview && <AIAssistant onAddComponent={addAIComponent} />}

      {/* Magic Build Modal */}
      {showMagicBuild && (
        <FullSiteGenerator 
          onGenerated={handleMagicBuild} 
          onClose={() => setShowMagicBuild(false)} 
        />
      )}
    </div>
  );
}
