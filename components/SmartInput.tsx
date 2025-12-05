import React, { useState, KeyboardEvent } from 'react';
import { parseReminderWithAI } from '../services/geminiService';
import { Reminder, Priority, Category } from '../types';

interface SmartInputProps {
  onAdd: (reminder: Reminder) => void;
}

const SmartInput: React.FC<SmartInputProps> = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      await handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    try {
      // 1. Parse with AI
      const parsed = await parseReminderWithAI(input);

      if (parsed) {
        // 2. Construct final reminder object
        const newReminder: Reminder = {
          id: crypto.randomUUID(),
          title: parsed.title,
          description: parsed.description,
          dueTime: parsed.dueTime || undefined,
          priority: parsed.priority,
          category: parsed.category,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        };

        onAdd(newReminder);
        setInput('');
      }
    } catch (err) {
      console.error("Failed to add reminder", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full relative">
      <div className="relative flex items-center bg-slate-800 border border-slate-700 rounded-2xl shadow-lg transition-all focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent">
        <div className="pl-4 text-indigo-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
          </svg>
        </div>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type naturally, e.g., 'Remind me to call Mom tomorrow at 5pm'..."
          className="w-full bg-transparent border-none text-slate-100 placeholder-slate-400 focus:ring-0 py-4 px-4 text-lg"
          disabled={isLoading}
        />
        
        <div className="pr-2">
            <button
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className={`p-2 rounded-xl flex items-center justify-center transition-all duration-200 ${
                !input.trim() || isLoading
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
            }`}
            >
            {isLoading ? (
                <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
            )}
            </button>
        </div>
      </div>
      <div className="text-xs text-slate-500 mt-2 ml-4">
        Powered by Gemini 2.5 Flash
      </div>
    </div>
  );
};

export default SmartInput;
