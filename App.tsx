import React, { useState, useEffect } from 'react';
import SmartInput from './components/SmartInput';
import ReminderCard from './components/ReminderCard';
import { Reminder } from './types';

const App: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    // Load from local storage on initial render
    try {
      const saved = localStorage.getItem('smart-reminders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load reminders", e);
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  useEffect(() => {
    // Save to local storage whenever reminders change
    localStorage.setItem('smart-reminders', JSON.stringify(reminders));
  }, [reminders]);

  const addReminder = (reminder: Reminder) => {
    setReminders(prev => [reminder, ...prev]);
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => 
      r.id === id ? { ...r, isCompleted: !r.isCompleted } : r
    ));
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const filteredReminders = reminders.filter(r => 
    activeTab === 'active' ? !r.isCompleted : r.isCompleted
  ).sort((a, b) => {
      // Sort by due time (soonest first), then creation time
      if (a.dueTime && b.dueTime) {
          return new Date(a.dueTime).getTime() - new Date(b.dueTime).getTime();
      }
      if (a.dueTime) return -1;
      if (b.dueTime) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const stats = {
      active: reminders.filter(r => !r.isCompleted).length,
      completed: reminders.filter(r => r.isCompleted).length
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 flex flex-col h-screen">
        
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
              SmartMind
            </h1>
            <p className="text-slate-400 mt-1">AI-Powered Task Management</p>
          </div>
          <div className="flex gap-4 text-sm font-medium">
              <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                  <span className="text-indigo-400 text-lg mr-1">{stats.active}</span> Pending
              </div>
              <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 text-lg mr-1">{stats.completed}</span> Done
              </div>
          </div>
        </header>

        {/* Input Area - Stickyish on desktop, but flows naturally here */}
        <div className="mb-8 z-10">
          <SmartInput onAdd={addReminder} />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 mb-6">
          <button
            onClick={() => setActiveTab('active')}
            className={`pb-3 px-4 text-sm font-medium transition-colors relative ${
              activeTab === 'active' 
                ? 'text-indigo-400' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Active Tasks
            {activeTab === 'active' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-3 px-4 text-sm font-medium transition-colors relative ${
              activeTab === 'completed' 
                ? 'text-indigo-400' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Completed
            {activeTab === 'completed' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full"></span>
            )}
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto pr-2 pb-20 space-y-3">
          {filteredReminders.length > 0 ? (
            filteredReminders.map(reminder => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onToggle={toggleReminder}
                onDelete={deleteReminder}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-slate-600">
              <div className="bg-slate-900 p-4 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
              </div>
              <p>No {activeTab} reminders found.</p>
              {activeTab === 'active' && <p className="text-sm mt-2">Try adding one above!</p>}
            </div>
          )}
        </div>

        {/* Footer/Info */}
        <div className="py-4 text-center text-xs text-slate-600">
            Reminders are stored locally on your device.
        </div>
      </div>
    </div>
  );
};

export default App;
