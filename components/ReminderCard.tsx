import React from 'react';
import { Reminder, Priority, Category } from '../types';

interface ReminderCardProps {
  reminder: Reminder;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const formatDate = (isoString?: string) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
};

const getPriorityColor = (priority: Priority) => {
  switch (priority) {
    case Priority.HIGH: return 'text-red-400 bg-red-400/10 border-red-400/20';
    case Priority.MEDIUM: return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    case Priority.LOW: return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  }
};

const getCategoryIcon = (category: Category) => {
  switch (category) {
    case Category.WORK: return '💼';
    case Category.PERSONAL: return '👤';
    case Category.SHOPPING: return '🛒';
    case Category.HEALTH: return '💊';
    case Category.FINANCE: return '💰';
    default: return '📌';
  }
};

const ReminderCard: React.FC<ReminderCardProps> = ({ reminder, onToggle, onDelete }) => {
  const isPastDue = reminder.dueTime && new Date(reminder.dueTime) < new Date() && !reminder.isCompleted;

  return (
    <div 
      className={`group relative p-4 rounded-xl border transition-all duration-300 hover:shadow-lg ${
        reminder.isCompleted 
          ? 'bg-slate-900/50 border-slate-800 opacity-60' 
          : 'bg-slate-800 border-slate-700 hover:border-slate-600'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(reminder.id)}
          className={`flex-shrink-0 mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            reminder.isCompleted
              ? 'bg-indigo-600 border-indigo-600 text-white'
              : 'border-slate-500 hover:border-indigo-500 text-transparent'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h3 className={`font-semibold text-lg truncate pr-2 ${reminder.isCompleted ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
              {reminder.title}
            </h3>
            <div className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${getPriorityColor(reminder.priority)}`}>
              {reminder.priority}
            </div>
          </div>
          
          {reminder.description && (
            <p className={`text-sm mt-1 ${reminder.isCompleted ? 'text-slate-600' : 'text-slate-400'}`}>
              {reminder.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-3">
             <span className="text-xs font-medium text-slate-500 flex items-center gap-1 bg-slate-900/50 px-2 py-1 rounded-md">
                {getCategoryIcon(reminder.category)} {reminder.category}
             </span>
             
             {reminder.dueTime && (
                <span className={`text-xs font-medium flex items-center gap-1 px-2 py-1 rounded-md ${
                    isPastDue 
                    ? 'text-red-400 bg-red-900/20' 
                    : 'text-indigo-300 bg-indigo-900/20'
                }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formatDate(reminder.dueTime)}
                </span>
             )}
          </div>
        </div>
      </div>

      {/* Delete Button (visible on hover) */}
      <button
        onClick={() => onDelete(reminder.id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-slate-500 hover:text-red-400"
        aria-label="Delete reminder"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default ReminderCard;
