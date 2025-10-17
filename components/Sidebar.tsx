
import React from 'react';
import { View } from '../types';
import { DocumentIcon, ChatIcon, BulbIcon, TargetIcon, BookIcon } from './Icons';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { view: View.Resume, icon: <DocumentIcon />, label: 'Resume Analyzer' },
    { view: View.Interview, icon: <ChatIcon />, label: 'Interview Simulator' },
    { view: View.Skills, icon: <BulbIcon />, label: 'Skill Advisor' },
    { view: View.Goals, icon: <TargetIcon />, label: 'Goal Tracker' },
    { view: View.Advice, icon: <BookIcon />, label: 'Role Explorer' },
  ];

  return (
    <aside className="w-64 bg-gray-950 p-4 flex flex-col border-r border-gray-700">
      <div className="flex items-center mb-8">
        <div className="bg-blue-600 p-2 rounded-lg mr-3">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
        <h1 className="text-xl font-bold text-white">AI Career Mentor</h1>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setCurrentView(item.view)}
            className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${
              currentView === item.view
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <div className="mr-3">{item.icon}</div>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
