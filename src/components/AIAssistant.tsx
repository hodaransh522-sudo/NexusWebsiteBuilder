import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, Code, Globe } from 'lucide-react';
import Markdown from 'react-markdown';
import { generateComponentSuggestion, generateBackendCode } from '../lib/gemini';
import { ComponentData } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'code' | 'component';
  data?: any;
}

interface AIAssistantProps {
  onAddComponent: (component: ComponentData) => void;
}

export const AIAssistant = ({ onAddComponent }: AIAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I am your Nexus AI. I can help you build frontend components or generate backend logic. What are we building today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (input.toLowerCase().includes('backend') || input.toLowerCase().includes('server') || input.toLowerCase().includes('api')) {
        const code = await generateBackendCode(input);
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: code || 'Sorry, I could not generate the backend code.',
          type: 'code'
        }]);
      } else {
        const component = await generateComponentSuggestion(input);
        if (component && component.type) {
          const newComp = { ...component, id: `ai-${Date.now()}` };
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: `I've generated a ${component.type} component for you. Would you like to add it to your canvas?`,
            type: 'component',
            data: newComp
          }]);
        } else {
          setMessages(prev => [...prev, { 
            role: 'assistant', 
            content: 'I can help you design components. Try asking "Create a modern hero section" or "Design a contact form".' 
          }]);
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Something went wrong. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isOpen ? 'w-96 h-[600px]' : 'w-14 h-14'}`}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-zinc-900 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        >
          <Sparkles size={24} />
        </button>
      ) : (
        <div className="w-full h-full bg-white border border-zinc-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 bg-zinc-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-emerald-400" />
              <span className="font-semibold text-sm">Nexus AI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white">
              <Globe size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-zinc-900 text-white rounded-tr-none' 
                    : 'bg-zinc-100 text-zinc-800 rounded-tl-none'
                }`}>
                  <div className="flex items-center gap-2 mb-1 opacity-50 text-[10px] uppercase font-bold">
                    {msg.role === 'assistant' ? <Bot size={12} /> : <User size={12} />}
                    {msg.role}
                  </div>
                  <div className="markdown-body">
                    <Markdown>{msg.content}</Markdown>
                  </div>
                  
                  {msg.type === 'component' && msg.data && (
                    <button
                      onClick={() => onAddComponent(msg.data)}
                      className="mt-3 w-full py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <Code size={14} /> Add to Canvas
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-100 p-3 rounded-2xl rounded-tl-none animate-pulse">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-zinc-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask AI to build something..."
                className="w-full pl-4 pr-12 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 top-1.5 p-2 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 disabled:opacity-50 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
