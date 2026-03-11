import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { ComponentData } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CanvasProps {
  components: ComponentData[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const RenderComponent = ({ component, selectedId, onSelect }: { component: ComponentData, selectedId: string | null, onSelect: (id: string) => void }) => {
  const isSelected = selectedId === component.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(component.id);
  };

  const commonProps = {
    onClick: handleClick,
    className: cn(
      "relative transition-all duration-200",
      isSelected ? "outline-2 outline-blue-500 outline-offset-2" : "hover:outline-1 hover:outline-zinc-300 hover:outline-offset-1",
      component.type === 'container' ? "min-h-[100px] p-4 border border-dashed border-zinc-200" : ""
    ),
    style: component.styles
  };

  switch (component.type) {
    case 'text':
      return <div {...commonProps}>{component.content || 'Double click to edit text'}</div>;
    case 'button':
      return <button {...commonProps}>{component.content || 'Click me'}</button>;
    case 'container':
      return (
        <div {...commonProps}>
          {component.children?.map(child => (
            <RenderComponent key={child.id} component={child} selectedId={selectedId} onSelect={onSelect} />
          ))}
          {!component.children?.length && (
            <div className="flex items-center justify-center h-full text-zinc-300 text-sm italic">
              Drop components here
            </div>
          )}
        </div>
      );
    case 'image':
      return (
        <img 
          {...commonProps} 
          src={component.props?.src || 'https://picsum.photos/seed/nexus/400/300'} 
          alt="Nexus" 
          referrerPolicy="no-referrer"
          className={cn(commonProps.className, "max-w-full h-auto")}
        />
      );
    case 'input':
      return <input {...commonProps} placeholder={component.content || 'Type here...'} className={cn(commonProps.className, "px-3 py-2 border border-zinc-300 rounded-md")} />;
    case 'navbar':
      return (
        <nav {...commonProps} className={cn(commonProps.className, "flex items-center justify-between p-4 bg-white border-b border-zinc-200")}>
          <div className="font-bold text-xl">Logo</div>
          <div className="flex gap-4">
            <span>Home</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </nav>
      );
    case 'footer':
      return (
        <footer {...commonProps} className={cn(commonProps.className, "p-8 bg-zinc-900 text-white text-center")}>
          <p>© 2026 Nexus Builder. All rights reserved.</p>
        </footer>
      );
    default:
      return null;
  }
};

export const Canvas = ({ components, selectedId, onSelect }: CanvasProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-root',
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex-1 bg-white shadow-2xl rounded-t-2xl mx-4 mt-4 overflow-y-auto p-8 transition-colors",
        isOver ? "bg-zinc-50" : "bg-white"
      )}
      onClick={() => onSelect('')}
    >
      {components.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-zinc-400">
          <div className="w-16 h-16 border-2 border-dashed border-zinc-200 rounded-2xl mb-4 flex items-center justify-center">
            <span className="text-2xl">+</span>
          </div>
          <p className="text-sm font-medium">Drag and drop components to start building</p>
          <p className="text-xs mt-1">Or use the AI Assistant to generate a layout</p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-4">
          {components.map((comp) => (
            <RenderComponent key={comp.id} component={comp} selectedId={selectedId} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
};
