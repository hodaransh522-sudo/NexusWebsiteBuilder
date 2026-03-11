import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Type, Layout, Type as TextIcon, Square, Image as ImageIcon, MousePointer2, Columns, PanelBottom } from 'lucide-react';
import { ComponentType } from '../types';

interface DraggableItemProps {
  type: ComponentType;
  label: string;
  icon: React.ReactNode;
}

const DraggableItem = ({ type, label, icon }: DraggableItemProps) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `sidebar-${type}`,
    data: { type }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="flex flex-col items-center justify-center p-4 bg-white border border-zinc-200 rounded-xl hover:border-zinc-900 hover:shadow-sm transition-all cursor-grab active:cursor-grabbing group"
    >
      <div className="text-zinc-500 group-hover:text-zinc-900 transition-colors">
        {icon}
      </div>
      <span className="mt-2 text-xs font-medium text-zinc-600 group-hover:text-zinc-900">{label}</span>
    </div>
  );
};

export const Sidebar = () => {
  const items: DraggableItemProps[] = [
    { type: 'container', label: 'Section', icon: <Layout size={20} /> },
    { type: 'text', label: 'Text', icon: <TextIcon size={20} /> },
    { type: 'button', label: 'Button', icon: <MousePointer2 size={20} /> },
    { type: 'image', label: 'Image', icon: <ImageIcon size={20} /> },
    { type: 'input', label: 'Input', icon: <Square size={20} /> },
    { type: 'navbar', label: 'Navbar', icon: <Columns size={20} /> },
    { type: 'footer', label: 'Footer', icon: <PanelBottom size={20} /> },
  ];

  return (
    <aside className="w-64 bg-zinc-50 border-r border-zinc-200 h-full overflow-y-auto p-6">
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">Components</h2>
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <DraggableItem key={item.type} {...item} />
          ))}
        </div>
      </div>
      
      <div className="mt-auto pt-6 border-t border-zinc-200">
        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Nexus Builder v1.0</p>
      </div>
    </aside>
  );
};
